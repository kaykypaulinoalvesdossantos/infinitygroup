import { getRequestConfig } from 'next-intl/server';
import { cookies, headers } from 'next/headers';

/**
 * Locales do site publico. Nao ha roteamento por locale: as URLs nao mudam
 * (nada de /en ou /es). A escolha vem do cookie NEXT_LOCALE, do pais
 * (x-vercel-ip-country) ou do accept-language, nesta ordem.
 * Ver docs/i18n.md.
 */
export const locales = ['pt-BR', 'en', 'es'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'pt-BR';
export const localeCookieName = 'NEXT_LOCALE';

// Paises de lingua espanhola (x-vercel-ip-country). BR/PT -> pt-BR; demais -> en.
const PT_COUNTRIES = new Set(['BR', 'PT']);
const ES_COUNTRIES = new Set([
  'ES', 'MX', 'AR', 'CO', 'CL', 'PE', 'VE', 'EC', 'GT', 'CU', 'BO', 'DO',
  'HN', 'PY', 'SV', 'NI', 'CR', 'PA', 'UY', 'PR',
]);

function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

function localeFromCountry(country: string): Locale {
  const code = country.trim().toUpperCase();
  if (PT_COUNTRIES.has(code)) return 'pt-BR';
  if (ES_COUNTRIES.has(code)) return 'es';
  return 'en';
}

function localeFromAcceptLanguage(value: string): Locale | undefined {
  const entries = value
    .split(',')
    .map((part) => {
      const [tag, ...params] = part.trim().split(';');
      const qParam = params.find((p) => p.trim().startsWith('q='));
      const q = qParam ? Number(qParam.trim().slice(2)) : 1;
      return { tag: tag.trim().toLowerCase(), q: Number.isNaN(q) ? 0 : q };
    })
    .filter((entry) => entry.tag.length > 0)
    .sort((a, b) => b.q - a.q);

  for (const { tag } of entries) {
    if (tag.startsWith('pt')) return 'pt-BR';
    if (tag.startsWith('es')) return 'es';
    if (tag.startsWith('en')) return 'en';
  }
  return undefined;
}

function resolveLocale(): Locale {
  const cookieStore = cookies();
  const cookieLocale = cookieStore.get(localeCookieName)?.value;
  if (isLocale(cookieLocale)) return cookieLocale;

  const headerStore = headers();
  const country = headerStore.get('x-vercel-ip-country');
  if (country) return localeFromCountry(country);

  const acceptLanguage = headerStore.get('accept-language');
  if (acceptLanguage) {
    const fromHeader = localeFromAcceptLanguage(acceptLanguage);
    if (fromHeader) return fromHeader;
  }

  return defaultLocale;
}

// ---------------------------------------------------------------------------
// Mensagens: src/messages/<locale>/<Namespace>.json (um arquivo por namespace).
// Os contextos precisam ser literais para o webpack gerar o bundle.
// ---------------------------------------------------------------------------

type Namespace = Record<string, unknown>;
type Catalog = Record<string, Namespace>;

const contexts: Record<Locale, WebpackRequireContext> = {
  'pt-BR': require.context('./messages/pt-BR', false, /\.json$/),
  en: require.context('./messages/en', false, /\.json$/),
  es: require.context('./messages/es', false, /\.json$/),
};

function readCatalog(context: WebpackRequireContext): Catalog {
  const catalog: Catalog = {};
  for (const key of context.keys() as string[]) {
    const name = key.replace(/^\.\//, '').replace(/\.json$/, '');
    catalog[name] = context(key) as Namespace;
  }
  return catalog;
}

const catalogs: Record<Locale, Catalog> = {
  'pt-BR': readCatalog(contexts['pt-BR']),
  en: readCatalog(contexts.en),
  es: readCatalog(contexts.es),
};

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function deepMerge(base: Record<string, unknown>, override: Record<string, unknown>): Record<string, unknown> {
  const result: Record<string, unknown> = { ...base };
  for (const [key, value] of Object.entries(override)) {
    const current = result[key];
    result[key] = isPlainObject(current) && isPlainObject(value) ? deepMerge(current, value) : value;
  }
  return result;
}

// Chaves ausentes no idioma escolhido caem para pt-BR (merge pt-BR -> locale).
function buildMessages(locale: Locale): Catalog {
  const fallback = catalogs['pt-BR'];
  const primary = catalogs[locale];
  const namespaces = new Set([...Object.keys(fallback), ...Object.keys(primary)]);
  const messages: Catalog = {};
  for (const namespace of namespaces) {
    messages[namespace] = deepMerge(fallback[namespace] ?? {}, primary[namespace] ?? {});
  }
  return messages;
}

const messagesByLocale: Record<Locale, Catalog> = {
  'pt-BR': buildMessages('pt-BR'),
  en: buildMessages('en'),
  es: buildMessages('es'),
};

export default getRequestConfig(async () => {
  const locale = resolveLocale();
  return {
    locale,
    messages: messagesByLocale[locale],
  };
});

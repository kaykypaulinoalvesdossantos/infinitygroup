import { getTranslations } from "next-intl/server"
import { createPageMetadata } from "@/lib/seo"

export async function generateMetadata() {
  const t = await getTranslations("ServiceMeta")
  return createPageMetadata(t("automacoes.title"), t("automacoes.description"), "/servicos/automacoes")
}

export default function AutomacoesLayout({ children }: { children: React.ReactNode }) {
  return children
}

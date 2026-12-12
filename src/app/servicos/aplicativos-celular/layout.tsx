import { getTranslations } from "next-intl/server"
import { createPageMetadata } from "@/lib/seo"

export async function generateMetadata() {
  const t = await getTranslations("ServiceMeta")
  return createPageMetadata(t("aplicativos-celular.title"), t("aplicativos-celular.description"), "/servicos/aplicativos-celular")
}

export default function AplicativosLayout({ children }: { children: React.ReactNode }) {
  return children
}

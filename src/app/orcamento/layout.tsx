import { getTranslations } from "next-intl/server"
import { createPageMetadata } from "@/lib/seo"

export async function generateMetadata() {
  const t = await getTranslations("PageMeta")
  return createPageMetadata(t("orcamento.title"), t("orcamento.description"), "/orcamento")
}

export default function OrcamentoLayout({ children }: { children: React.ReactNode }) {
  return children
}

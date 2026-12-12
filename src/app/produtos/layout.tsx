import { getTranslations } from "next-intl/server"
import { createPageMetadata } from "@/lib/seo"

export async function generateMetadata() {
  const t = await getTranslations("PageMeta")
  return createPageMetadata(t("produtos.title"), t("produtos.description"), "/produtos")
}

export default function ProdutosLayout({ children }: { children: React.ReactNode }) {
  return children
}

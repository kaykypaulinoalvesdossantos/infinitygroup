import { getTranslations } from "next-intl/server"
import { createPageMetadata } from "@/lib/seo"

export async function generateMetadata() {
  const t = await getTranslations("PageMeta")
  return createPageMetadata(t("loja.title"), t("loja.description"), "/loja")
}

export default function LojaLayout({ children }: { children: React.ReactNode }) {
  return children
}

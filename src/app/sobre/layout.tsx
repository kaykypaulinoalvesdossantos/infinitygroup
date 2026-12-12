import { getTranslations } from "next-intl/server"
import { createPageMetadata } from "@/lib/seo"

export async function generateMetadata() {
  const t = await getTranslations("PageMeta")
  return createPageMetadata(t("sobre.title"), t("sobre.description"), "/sobre")
}

export default function SobreLayout({ children }: { children: React.ReactNode }) {
  return children
}

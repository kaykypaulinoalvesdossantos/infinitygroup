import { getTranslations } from "next-intl/server"
import { createPageMetadata } from "@/lib/seo"

export async function generateMetadata() {
  const t = await getTranslations("PageMeta")
  return createPageMetadata(t("marketing.title"), t("marketing.description"), "/marketing")
}

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return children
}

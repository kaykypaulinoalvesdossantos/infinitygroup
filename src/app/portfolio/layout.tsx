import { getTranslations } from "next-intl/server"
import { createPageMetadata } from "@/lib/seo"

export async function generateMetadata() {
  const t = await getTranslations("PageMeta")
  return createPageMetadata(t("portfolio.title"), t("portfolio.description"), "/portfolio")
}

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return children
}

import { getTranslations } from "next-intl/server"
import { createPageMetadata } from "@/lib/seo"

export async function generateMetadata() {
  const t = await getTranslations("ServiceMeta")
  return createPageMetadata(t("websites.title"), t("websites.description"), "/servicos/websites")
}

export default function WebsitesLayout({ children }: { children: React.ReactNode }) {
  return children
}

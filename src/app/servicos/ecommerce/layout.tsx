import { getTranslations } from "next-intl/server"
import { createPageMetadata } from "@/lib/seo"

export async function generateMetadata() {
  const t = await getTranslations("ServiceMeta")
  return createPageMetadata(t("ecommerce.title"), t("ecommerce.description"), "/servicos/ecommerce")
}

export default function EcommerceLayout({ children }: { children: React.ReactNode }) {
  return children
}

import { getTranslations } from "next-intl/server"
import { createPageMetadata } from "@/lib/seo"

export async function generateMetadata() {
  const t = await getTranslations("ServiceMeta")
  return createPageMetadata(t("aplicativos-computador.title"), t("aplicativos-computador.description"), "/servicos/aplicativos-computador")
}

export default function SoftwareLayout({ children }: { children: React.ReactNode }) {
  return children
}

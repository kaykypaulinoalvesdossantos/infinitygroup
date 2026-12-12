import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getLocale } from "next-intl/server"
import { createPageMetadata } from "@/lib/seo"
import { getProject, portfolioItems } from "./projects-data"

export const dynamicParams = false

// Sufixo do <title> por locale. Usamos title.absolute para nao repetir o
// template "%s | Infinity Groups" definido no layout raiz.
const PORTFOLIO_SUFFIX: Record<string, string> = {
  "pt-BR": "Portfólio Infinity Groups",
  en: "Infinity Groups portfolio",
  es: "Portafolio Infinity Groups",
}

export function generateStaticParams() {
  return portfolioItems.map((project) => ({ id: project.id }))
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const project = getProject(params.id)

  if (!project) {
    notFound()
  }

  const locale = await getLocale()
  const title = `${project.title} | ${PORTFOLIO_SUFFIX[locale] ?? PORTFOLIO_SUFFIX["pt-BR"]}`

  const base = createPageMetadata(title, project.description, `/portfolio/${project.id}`)

  return {
    ...base,
    title: { absolute: title },
    openGraph: {
      ...base.openGraph,
      images: [{ url: project.image, alt: project.title }],
    },
  }
}

export default function CaseLayout({ children }: { children: React.ReactNode }) {
  return children
}

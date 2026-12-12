import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ConditionalLayout } from "@/components/conditional-layout"
import { NextIntlClientProvider } from "next-intl"
import { getLocale, getMessages, getTranslations } from "next-intl/server"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700"],
})

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Metadata")
  const siteTitle = t("title")
  const siteDescription = t("description")
  const ogDescription = t("ogDescription")

  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.infinitygroups.com.br"),
    title: {
      default: siteTitle,
      template: "%s | Infinity Groups",
    },
    description: siteDescription,
    keywords: t.raw("keywords") as string[],
    authors: [{ name: "Infinity Groups" }],
    creator: "Infinity Groups",
    publisher: "Infinity Groups",
    category: "technology",
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: t("ogLocale"),
      url: "/",
      siteName: "Infinity Groups",
      title: siteTitle,
      description: ogDescription,
      images: [{
        url: "/images/logo-Infinity/logo-optimized-next.webp",
        width: 640,
        height: 393,
        alt: "Infinity Groups",
      }],
    },
    twitter: {
      card: "summary_large_image",
      title: siteTitle,
      description: ogDescription,
      images: ["/images/logo-Infinity/logo-optimized-next.webp"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    icons: { icon: "/favicon.ico" },
  }
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FFFFFF",
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const locale = await getLocale()
  const messages = await getMessages()
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.infinitygroups.com.br"
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Infinity Groups",
    url: siteUrl,
    logo: `${siteUrl}/images/logo-Infinity/logo-optimized-next.webp`,
    email: "contato@infinitygroup.tech",
    telephone: "+55-11-94533-2464",
    address: {
      "@type": "PostalAddress",
      addressLocality: "São Paulo",
      addressRegion: "SP",
      addressCountry: "BR",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+55-11-94533-2464",
      contactType: "sales",
      availableLanguage: ["Portuguese", "English", "Spanish"],
    },
  }

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${inter.variable} font-sans`} suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ConditionalLayout>{children}</ConditionalLayout>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}

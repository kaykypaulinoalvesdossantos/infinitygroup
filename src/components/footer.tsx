
"use client"

import Link from "next/link"
import Image from "next/image"
import { Linkedin, Instagram, MessageCircle } from "lucide-react"
import { useTranslations } from "next-intl"

export default function Footer() {
  const t = useTranslations("Footer")
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-card text-muted-foreground border-t border-border">
      <div className="container-premium py-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Brand Column */}
          <div className="md:col-span-1 space-y-6">
            <Link href="/" className="inline-block">
              <span className="flex items-center gap-3">
                <Image
                  src="/images/logo-Infinity/infinity-symbol.webp"
                  alt=""
                  width={355}
                  height={128}
                  sizes="100px"
                  className="h-9 w-auto"
                />
                <Image
                  src="/images/logo-Infinity/infinity-wordmark.webp"
                  alt="Infinity Groups"
                  width={546}
                  height={128}
                  sizes="150px"
                  className="h-9 w-auto"
                />
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs">
              {t("tagline")}
            </p>

            {/* Social Icons */}
            <div className="flex gap-4 pt-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("socialLinkedin")}
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-primary-hover hover:text-primary-foreground md:hover:scale-110 transition-all duration-300"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("socialInstagram")}
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-primary-hover hover:text-primary-foreground md:hover:scale-110 transition-all duration-300"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://wa.me/5511945332464"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("socialWhatsapp")}
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-primary-hover hover:text-primary-foreground md:hover:scale-110 transition-all duration-300"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Solutions Column */}
          <div>
            <h3 className="font-bold text-foreground mb-6 uppercase tracking-wider text-xs">{t("solutionsTitle")}</h3>
            <ul className="space-y-4 text-sm">
              <li>
                <Link href="/servicos/aplicativos-computador" className="hover:text-link transition-colors duration-200">
                  {t("solutions.custom")}
                </Link>
              </li>
              <li>
                <Link href="/servicos/aplicativos-celular" className="hover:text-link transition-colors duration-200">
                  {t("solutions.webMobile")}
                </Link>
              </li>
              <li>
                <Link href="/servicos/automacoes" className="hover:text-link transition-colors duration-200">
                  {t("solutions.automation")}
                </Link>
              </li>
              <li>
                <Link href="/servicos/ecommerce" className="hover:text-link transition-colors duration-200">
                  {t("solutions.ecommerce")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Institutional Column */}
          <div>
            <h3 className="font-bold text-foreground mb-6 uppercase tracking-wider text-xs">{t("institutionalTitle")}</h3>
            <ul className="space-y-4 text-sm">
              <li>
                <Link href="/sobre" className="hover:text-link transition-colors duration-200">
                  {t("institutional.about")}
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-link transition-colors duration-200">
                  {t("institutional.cases")}
                </Link>
              </li>
              <li>
                <Link href="/orcamento" className="hover:text-link transition-colors duration-200">
                  {t("institutional.startProject")}
                </Link>
              </li>
              <li>
                <Link href="/loja" className="hover:text-link transition-colors duration-200">
                  {t("institutional.nfcStore")}
                </Link>
              </li>
              <li>
                <Link href="https://wa.me/5511945332464" target="_blank" rel="noopener noreferrer" className="hover:text-link transition-colors duration-200">
                  {t("institutional.consultant")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact/Address Column */}
          <div>
            <h3 className="font-bold text-foreground mb-6 uppercase tracking-wider text-xs">{t("contactTitle")}</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <span className="text-foreground font-medium">{t("city")}</span>
              </li>
              <li>
                {t("address")}
              </li>
              <li>
                <a href="mailto:contato@infinitygroup.tech" className="break-all hover:text-link transition-colors">
                  contato@infinitygroup.tech
                </a>
              </li>
              <li>
                <a href="tel:+5511945332464" className="hover:text-link transition-colors">
                  +55 (11) 94533-2464
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-muted-foreground">
          <p className="text-center md:text-left">{t("copyright", { year: String(currentYear) })}</p>
          <Link href="/orcamento" className="hover:text-foreground transition-colors">
            {t("talkToInfinity")}
          </Link>
        </div>
      </div>
    </footer>
  )
}

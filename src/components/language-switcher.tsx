"use client"

import { useTransition } from "react"
import { useRouter } from "next/navigation"
import { useLocale, useTranslations } from "next-intl"
import type { Locale } from "@/i18n"

const options: { locale: Locale; short: string; name: string }[] = [
  { locale: "pt-BR", short: "PT", name: "Português" },
  { locale: "en", short: "EN", name: "English" },
  { locale: "es", short: "ES", name: "Español" },
]

type LanguageSwitcherProps = {
  /** true quando a navbar esta sobre o hero escuro (texto branco) */
  onDark?: boolean
  className?: string
}

export function LanguageSwitcher({ onDark = false, className = "" }: LanguageSwitcherProps) {
  const current = useLocale()
  const t = useTranslations("Navbar")
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const selectLocale = (locale: Locale) => {
    if (locale === current) return
    document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000; samesite=lax`
    startTransition(() => router.refresh())
  }

  const containerTone = onDark ? "border-white/25" : "border-border"
  const idleTone = onDark
    ? "text-white/80 hover:text-white hover:bg-white/10"
    : "text-muted-foreground hover:text-link hover:bg-muted"
  const activeTone = onDark
    ? "bg-white/20 text-white font-bold"
    : "bg-primary text-primary-foreground"

  return (
    <div
      role="group"
      aria-label={t("languageLabel")}
      className={`inline-flex items-center gap-0.5 rounded-lg border p-0.5 text-xs font-semibold ${containerTone} ${className}`}
    >
      {options.map((option) => {
        const active = option.locale === current
        return (
          <button
            key={option.locale}
            type="button"
            aria-label={option.name}
            aria-pressed={active}
            disabled={isPending}
            onClick={() => selectLocale(option.locale)}
            className={`min-h-8 min-w-9 rounded-md px-2.5 py-1.5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-wait ${active ? activeTone : idleTone}`}
          >
            {option.short}
          </button>
        )
      })}
    </div>
  )
}

export default LanguageSwitcher

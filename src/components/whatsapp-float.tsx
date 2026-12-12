"use client"

import { MessageCircle } from "lucide-react"
import { useTranslations } from "next-intl"

const WHATSAPP_URL = "https://wa.me/5511945332464"

export default function WhatsAppFloat() {
  const t = useTranslations("WhatsAppFloat")

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("ariaLabel")}
      className="fixed bottom-[calc(20px+env(safe-area-inset-bottom))] right-[calc(20px+env(safe-area-inset-right))] z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 transition-transform duration-300 hover:scale-105 hover:bg-[#20BD5A] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40"
    >
      <MessageCircle size={28} aria-hidden="true" />
    </a>
  )
}

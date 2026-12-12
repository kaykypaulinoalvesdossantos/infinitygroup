"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { useTranslations } from "next-intl"

export default function CTASection() {
    const t = useTranslations("CTASection")
    return (
        <section className="w-full min-h-[550px] lg:min-h-[650px] py-16 relative overflow-hidden flex items-center">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="https://images.unsplash.com/photo-1548372290-8d01b6c8e78c?q=80&w=2669&auto=format&fit=crop"
                    alt={t("imageAlt")}
                    fill
                    sizes="100vw"
                    className="object-cover object-[center_35%]"
                />
                {/* Dark Gradient Overlay for Text Readability - Stronger on left */}
                <div className="absolute inset-0 bg-[#0F172A]/75 md:bg-transparent md:bg-gradient-to-r md:from-[#0F172A] md:via-[#0F172A]/80 md:to-transparent" />
            </div>

            <div className="container-premium relative z-10 w-full flex items-center">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="max-w-3xl"
                >
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight leading-[1.1] drop-shadow-xl">
                        {t("title")}{" "}
                        <span className="text-[#00B8FF]">{t("highlight")}</span>
                    </h2>

                    <p className="text-lg md:text-xl text-white/90 mb-10 max-w-xl drop-shadow">
                        {t("text")}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                        <Link
                            href="/orcamento"
                            className="inline-flex items-center justify-center px-10 py-5 bg-primary text-primary-foreground font-bold text-lg rounded-full hover:bg-primary-hover transition-all duration-300 shadow-[0_0_20px_rgba(0,184,255,0.4)] hover:shadow-[0_0_30px_rgba(0,184,255,0.6)] md:hover:-translate-y-1"
                        >
                            {t("cta")}
                        </Link>
                        <a
                            href="https://wa.me/5511945332464"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center px-10 py-5 bg-transparent border-2 border-white text-white font-bold text-lg rounded-full hover:bg-white hover:text-[#0F172A] transition-all duration-300 md:hover:-translate-y-1"
                        >
                            {t("whatsapp")}
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

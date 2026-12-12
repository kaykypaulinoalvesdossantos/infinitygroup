"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight, Check, Users, ChevronRight } from "lucide-react"
import { useTranslations } from "next-intl"
import { Button } from "@/components/ui/button"
import { OptimizedImage } from '@/components/ui/optimized-image'

// Produtos Exclusivos Infinity (Apenas CRM). Textos em messages/<locale>/ProdutosPage.json, por id do produto.
const products = [
    {
        id: "infinity-crm",
        category: "crm",
        name: "Infinity CRM",
        icon: Users,
        color: "purple", // 🟣
    }
]

export default function ProdutosPage() {
    const t = useTranslations("ProdutosPage")

    const scrollToContent = () => {
        document.getElementById('explore-ecosystem')?.scrollIntoView({ behavior: 'smooth' })
    }

    // Helper para cores dinâmicas
    const getColorClasses = (color: string) => {
        const colors: Record<string, { bg: string, text: string, border: string, check: string }> = {
            purple: { bg: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-200', check: 'text-purple-500' },
        }
        return colors[color] || colors.purple
    }

    return (
        <main className="flex flex-col w-full bg-background">

            {/* HERO SECTION */}
            <section className="relative w-full min-h-[85svh] bg-slate-900 flex items-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <OptimizedImage
                        src="/images/products-hero-bg.png"
                        alt={t("heroImageAlt")}
                        fill
                        priority
                        sizes="100vw"
                        className="opacity-60"
                    />
                    <div className="absolute inset-0 bg-slate-950/75 md:bg-gradient-to-r md:from-slate-950 md:via-slate-900/90 md:to-slate-900/50 md:bg-transparent" />
                </div>

                <div className="container-premium relative z-10 w-full pt-28 pb-28 lg:pt-32">
                    <div className="max-w-4xl">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                                {t.rich("heroTitle", {
                                    brand: (chunks) => <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">{chunks}</span>,
                                })}
                            </h1>
                            <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-3xl">
                                {t("heroLead")}
                                <span className="text-white/90 text-lg mt-2 block">{t("heroLeadDetail")}</span>
                            </p>

                            <div className="flex flex-wrap gap-4">
                                <Button
                                    size="lg"
                                    onClick={scrollToContent}
                                    className="bg-primary hover:bg-primary-hover text-primary-foreground font-bold text-lg h-14 px-8 rounded-full shadow-[0_0_20px_rgba(0,184,255,0.3)] hover:shadow-[0_0_30px_rgba(0,184,255,0.5)] transition-all"
                                >
                                    {t("explore")}
                                </Button>
                                <Button
                                    size="lg"
                                    asChild
                                    className="bg-[#12121E] text-white hover:bg-black border border-slate-700 h-14 px-8 rounded-full font-semibold transition-all cursor-pointer"
                                >
                                    <Link href="/orcamento">{t("talkToSpecialist")}</Link>
                                </Button>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* THE "SMILE" CURVE */}
                <div className="absolute bottom-0 left-0 right-0 z-20 flex items-end justify-center pointer-events-none">
                    <div className="flex-1 h-[70px] bg-background mr-[-1px]" />
                    <div className="relative shrink-0 w-[505px] h-[70px] pointer-events-auto z-10">
                        <a
                            href="#explore-ecosystem"
                            aria-label={t("goToContent")}
                            onClick={(e) => { e.preventDefault(); scrollToContent() }}
                            className="block relative w-full h-full"
                        >
                            <svg
                                version="1.1"
                                xmlns="http://www.w3.org/2000/svg"
                                x="0px"
                                y="0px"
                                viewBox="0 0 505.7 70.1"
                                className="w-full h-full"
                                preserveAspectRatio="none"
                            >
                                <path
                                    className="fill-background"
                                    d="M351,32.6c-55.9,30.1-71.4,32.7-98.2,32.7s-42.3-2.6-98.2-32.7S28,0,28,0H0v70.1h28h449.6h28.1V0h-28.1C477.6,0,407,2.5,351,32.6z"
                                />
                            </svg>
                            {/* Outer element keeps centering, inner element animates */}
                            <div className="absolute top-[28px] left-1/2 -translate-x-1/2 -translate-y-full">
                                <div className="motion-safe:animate-bounce">
                                    <svg
                                        width="20"
                                        height="12"
                                        viewBox="0 0 20 12"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M10 12L0 0H20L10 12Z"
                                            fill="#FAFBFC"
                                        />
                                    </svg>
                                </div>
                            </div>
                        </a>
                    </div>
                    <div className="flex-1 h-[70px] bg-background ml-[-1px]" />
                </div>
            </section>

            {/* DESTAQUE DE CATEGORIA & ECOSSYSTEMA */}
            <section id="explore-ecosystem" className="py-24 bg-background scroll-mt-24 lg:scroll-mt-28">
                <div className="container-premium">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
                            {t("ecosystemTitle")}
                        </h2>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                            {t("ecosystemSubtitle")}
                        </p>
                    </div>

                    {/* Product Cards Grid - Centered Single Item */}
                    <div className="flex justify-center">
                        <AnimatePresence mode="popLayout">
                            {products.map((product) => {
                                const styles = getColorClasses(product.color)
                                const highlights = t.raw(`products.${product.id}.highlights`) as string[]
                                return (
                                    <motion.div
                                        key={product.id}
                                        layout
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        transition={{ duration: 0.3 }}
                                        whileHover={{ y: -4, transition: { duration: 0.3 } }}
                                        className="bg-card rounded-[2rem] p-8 border border-border shadow-xl shadow-slate-200/50 dark:shadow-black/20 hover:shadow-2xl hover:border-purple-200 transition-[box-shadow,border-color,background-color] duration-300 flex flex-col group relative overflow-hidden max-w-md w-full"
                                    >
                                        <div className="mb-6 flex items-start justify-between">
                                            <div className="relative w-24 h-24 rounded-full overflow-hidden shadow-2xl border-4 border-white bg-black md:group-hover:scale-105 transition-transform duration-500 flex-shrink-0">
                                                <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                                                <OptimizedImage
                                                    src="/images/logo_produtos/Foto do zap.png"
                                                    alt={t("logoAlt")}
                                                    width={96}
                                                    height={96}
                                                    className="object-cover w-full h-full"
                                                />
                                            </div>
                                            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg shadow-blue-500/20">
                                                {t("featured")}
                                            </div>
                                        </div>

                                        <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-purple-600 transition-colors">
                                            {product.name}
                                        </h3>

                                        <p className="text-muted-foreground mb-8 leading-relaxed flex-grow">
                                            {t(`products.${product.id}.description`)}
                                        </p>

                                        <div className="space-y-3 mb-8">
                                            {highlights.map((item, i) => (
                                                <div key={i} className="flex items-center gap-3 text-sm font-medium text-foreground">
                                                    <Check className={`w-4 h-4 ${styles.check}`} />
                                                    {item}
                                                </div>
                                            ))}
                                        </div>

                                        <div className="flex flex-col gap-3 mt-auto">
                                            <Button
                                                asChild
                                                className="w-full bg-primary text-primary-foreground hover:bg-purple-600 font-semibold h-12 rounded-xl transition-colors cursor-pointer"
                                            >
                                                <Link href={`/produtos/${product.id}`}>
                                                    {t(`products.${product.id}.primaryCta`)} <ChevronRight className="w-4 h-4 ml-2" />
                                                </Link>
                                            </Button>

                                            <Button
                                                asChild
                                                variant="ghost"
                                                className="w-full text-muted-foreground hover:text-foreground hover:bg-muted font-medium h-12 rounded-xl border border-transparent hover:border-input cursor-pointer"
                                            >
                                                <Link href="/orcamento">
                                                    {t(`products.${product.id}.secondaryCta`)}
                                                </Link>
                                            </Button>
                                        </div>
                                    </motion.div>
                                )
                            })}
                        </AnimatePresence>
                    </div>
                </div>
            </section>

            {/* NOVIDADE LOJA NFC */}
            <section className="pb-24 bg-background">
                <div className="container-premium">
                    <div className="bg-primary text-primary-foreground rounded-[2rem] p-8 md:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                        <div className="max-w-2xl">
                            <span className="block text-primary-foreground uppercase text-sm font-bold mb-4">{t("newBadge")}</span>
                            <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">{t("nfcTitle")}</h2>
                            <p className="text-lg text-primary-foreground/90 leading-relaxed">{t("nfcText")}</p>
                        </div>
                        <div className="shrink-0">
                            <Button
                                asChild
                                className="bg-[#00B8FF] hover:bg-[#009bd6] text-black font-bold h-14 px-8 rounded-full cursor-pointer"
                            >
                                <Link href="/loja">{t("nfcCta")}</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* VALOR INSTITUCIONAL SECTION */}
            <section className="py-24 bg-muted border-y border-input">
                <div className="container-premium">
                    <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                        <div>
                            <span className="text-blue-600 font-bold tracking-wider text-sm uppercase mb-4 block">
                                {t("whyEyebrow")}
                            </span>
                            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                                {t("whyTitle")}
                            </h2>
                            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                                {t("whyLead")}
                            </p>

                            <div className="space-y-6">
                                {(t.raw("whyList") as string[]).map((item, i) => (
                                    <div key={i} className="flex items-start gap-4 p-4 bg-card rounded-xl shadow-sm border border-border">
                                        <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <Check className="w-3.5 h-3.5 text-white" />
                                        </div>
                                        <span className="text-lg font-medium text-foreground">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative">
                            <div className="absolute -inset-4 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-[2rem] rotate-3 blur-lg opacity-50" />
                            <div className="relative bg-card rounded-[2rem] overflow-hidden shadow-2xl border border-border aspect-square flex items-center justify-center">
                                <OptimizedImage
                                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2340&auto=format&fit=crop"
                                    alt={t("supportImageAlt")}
                                    fill
                                    sizes="(max-width: 1023px) 100vw, 50vw"
                                    className="transition-transform duration-700 md:hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent flex items-end p-8">
                                    <div className="rounded-lg bg-slate-950/85 px-4 py-3 text-white">
                                        <p className="font-bold text-lg">{t("supportTitle")}</p>
                                        <p className="text-white/85">{t("supportText")}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA FINAL (Conversão) */}
            <section className="py-24 relative overflow-hidden bg-card">
                <div className="container-premium relative z-10">
                    <div className="bg-[#0052CC] rounded-[3rem] px-6 py-16 md:p-24 text-center text-white relative overflow-hidden shadow-2xl shadow-blue-900/30">
                        {/* Decorative Elements (desktop only, avoids large blur cost on mobile) */}
                        <div className="hidden md:block absolute top-0 right-0 w-[600px] h-[600px] bg-card/5 rounded-full blur-[100px] transform translate-x-1/3 -translate-y-1/3" />
                        <div className="hidden md:block absolute bottom-0 left-0 w-[400px] h-[400px] bg-card/5 rounded-full blur-[80px] transform -translate-x-1/3 translate-y-1/3" />

                        <div className="relative z-10 max-w-4xl mx-auto">
                            <h2 className="text-3xl md:text-5xl font-bold mb-8 tracking-tight">
                                {t("ctaTitle")}
                            </h2>
                            <p className="text-xl text-blue-100 mb-12 leading-relaxed max-w-2xl mx-auto">
                                {t("ctaText")}
                            </p>

                            <div className="flex justify-center">
                                <Button
                                    asChild
                                    className="bg-primary text-primary-foreground hover:bg-primary-hover font-bold text-lg md:text-xl h-auto min-h-[56px] md:h-20 w-full sm:w-auto whitespace-normal px-6 md:px-16 rounded-full shadow-lg transition-all md:hover:scale-105 cursor-pointer"
                                >
                                    <Link href="/orcamento">{t("ctaButton")}</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </main>
    )
}

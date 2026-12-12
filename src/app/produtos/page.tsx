"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Check, ChevronRight, ExternalLink, Car, Pill, Trophy, Bell } from "lucide-react"
import { useTranslations } from "next-intl"
import { Button } from "@/components/ui/button"
import { OptimizedImage } from '@/components/ui/optimized-image'

// Produtos Infinity. Textos em messages/<locale>/ProdutosPage.json, por id do produto.
const liveProducts = [
    {
        id: "infinity-crm",
        name: "Infinity CRM",
        logo: "/images/logo_produtos/Foto do zap.png",
        logoStyle: "round" as const,
        href: "/produtos/infinity-crm",
        external: false,
    },
    {
        id: "insureflow",
        name: "Infinity InsureFlow",
        logo: "/email/insureflow-logo.png",
        logoStyle: "wide" as const,
        href: "https://insureflow.com.br/",
        external: true,
    },
]

const soonProducts = [
    { id: "infinity-auto", name: "Infinity Auto", icon: Car },
    { id: "infinity-farma", name: "Infinity Farma", icon: Pill },
    { id: "infinity-arena", name: "Infinity Arena", icon: Trophy },
]

export default function ProdutosPage() {
    const t = useTranslations("ProdutosPage")

    const scrollToContent = () => {
        document.getElementById('explore-ecosystem')?.scrollIntoView({ behavior: 'smooth' })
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

                    {/* Produtos no ar */}
                    <div className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
                        {liveProducts.map((product) => {
                            const highlights = t.raw(`products.${product.id}.highlights`) as string[]
                            return (
                                <motion.div
                                    key={product.id}
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4 }}
                                    className="bg-card rounded-[2rem] p-8 border border-border shadow-xl shadow-slate-200/50 dark:shadow-black/20 hover:shadow-2xl hover:border-primary/30 transition-[box-shadow,border-color] duration-300 flex flex-col"
                                >
                                    <div className="mb-6 flex items-center justify-between gap-4 min-h-24">
                                        {product.logoStyle === "round" ? (
                                            <div className="relative w-24 h-24 rounded-full overflow-hidden shadow-lg border-4 border-white bg-black flex-shrink-0">
                                                <OptimizedImage src={product.logo} alt={product.name} width={96} height={96} className="object-cover w-full h-full" />
                                            </div>
                                        ) : (
                                            <div className="h-20 flex items-center rounded-2xl bg-white px-4 border border-border">
                                                <OptimizedImage src={product.logo} alt={product.name} width={220} height={58} className="h-12 w-auto object-contain" />
                                            </div>
                                        )}
                                        <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap">
                                            {t("liveBadge")}
                                        </span>
                                    </div>

                                    <p className="text-sm font-semibold text-primary mb-1">{t(`products.${product.id}.tagline`)}</p>
                                    <h3 className="text-2xl font-bold text-foreground mb-3">{product.name}</h3>
                                    <p className="text-muted-foreground mb-6 leading-relaxed flex-grow">
                                        {t(`products.${product.id}.description`)}
                                    </p>

                                    <div className="space-y-3 mb-8">
                                        {highlights.map((item, i) => (
                                            <div key={i} className="flex items-center gap-3 text-sm font-medium text-foreground">
                                                <Check className="w-4 h-4 text-primary flex-shrink-0" />
                                                {item}
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex flex-col gap-3 mt-auto">
                                        <Button asChild className="w-full font-semibold h-12 rounded-xl">
                                            {product.external ? (
                                                <a href={product.href} target="_blank" rel="noopener noreferrer">
                                                    {t(`products.${product.id}.primaryCta`)} <ExternalLink className="w-4 h-4 ml-2" />
                                                </a>
                                            ) : (
                                                <Link href={product.href}>
                                                    {t(`products.${product.id}.primaryCta`)} <ChevronRight className="w-4 h-4 ml-2" />
                                                </Link>
                                            )}
                                        </Button>
                                        <Button asChild variant="ghost" className="w-full text-muted-foreground hover:text-foreground font-medium h-12 rounded-xl border border-transparent hover:border-input">
                                            <a href={`https://wa.me/5511945332464?text=${encodeURIComponent(t(`products.${product.id}.whatsappText`))}`} target="_blank" rel="noopener noreferrer">
                                                {t("demoCta")}
                                            </a>
                                        </Button>
                                    </div>
                                </motion.div>
                            )
                        })}
                    </div>

                    {/* Em breve */}
                    <div className="max-w-5xl mx-auto mt-16">
                        <h3 className="text-2xl font-bold text-foreground mb-2 text-center">{t("soonTitle")}</h3>
                        <p className="text-muted-foreground text-center mb-8">{t("soonSubtitle")}</p>
                        <div className="grid gap-6 md:grid-cols-3">
                            {soonProducts.map((product) => {
                                const Icon = product.icon
                                return (
                                    <div key={product.id} className="bg-card rounded-3xl p-6 border border-dashed border-border flex flex-col">
                                        <div className="flex items-center justify-between mb-5">
                                            <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                                                <Icon className="w-6 h-6" aria-hidden="true" />
                                            </div>
                                            <span className="bg-amber-50 text-amber-700 border border-amber-200 px-3 py-1 rounded-full text-xs font-bold">
                                                {t("soonBadge")}
                                            </span>
                                        </div>
                                        <h4 className="text-lg font-bold text-foreground mb-1">{product.name}</h4>
                                        <p className="text-sm font-semibold text-primary mb-2">{t(`products.${product.id}.tagline`)}</p>
                                        <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-grow">{t(`products.${product.id}.description`)}</p>
                                        <a
                                            href={`https://wa.me/5511945332464?text=${encodeURIComponent(t(`products.${product.id}.whatsappText`))}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center justify-center gap-2 h-11 rounded-xl border border-input text-sm font-semibold text-foreground hover:bg-muted transition-colors"
                                        >
                                            <Bell className="w-4 h-4" aria-hidden="true" /> {t("notifyCta")}
                                        </a>
                                    </div>
                                )
                            })}
                        </div>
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

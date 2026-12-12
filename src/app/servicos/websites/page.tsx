"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  MessageSquare,
  Sparkles,
  ThumbsUp,
  Zap,
  Search,
  Smartphone,
  Shield,
  Layout,
} from "lucide-react"
import { useTranslations } from "next-intl"
import { Button } from "@/components/ui/button"
import { OptimizedImage } from '@/components/ui/optimized-image'

export default function WebsitesPage() {
  const t = useTranslations("ServiceWebsites")
  const benefits = [
    { icon: <Globe className="w-6 h-6" />, title: t("benefits.globalPresence.title"), desc: t("benefits.globalPresence.desc") },
    { icon: <Search className="w-6 h-6" />, title: t("benefits.seo.title"), desc: t("benefits.seo.desc") },
    { icon: <Smartphone className="w-6 h-6" />, title: t("benefits.mobileFirst.title"), desc: t("benefits.mobileFirst.desc") },
    { icon: <Shield className="w-6 h-6" />, title: t("benefits.security.title"), desc: t("benefits.security.desc") },
    { icon: <Layout className="w-6 h-6" />, title: t("benefits.uxui.title"), desc: t("benefits.uxui.desc") },
    { icon: <Zap className="w-6 h-6" />, title: t("benefits.performance.title"), desc: t("benefits.performance.desc") },
  ]

  const steps = [
    { step: "01", icon: <Sparkles className="w-6 h-6" />, title: t("howSteps.free.title"), text: t("howSteps.free.text") },
    { step: "02", icon: <MessageSquare className="w-6 h-6" />, title: t("howSteps.adjust.title"), text: t("howSteps.adjust.text") },
    { step: "03", icon: <ThumbsUp className="w-6 h-6" />, title: t("howSteps.pay.title"), text: t("howSteps.pay.text") },
  ]

  const portfolio = [
    { id: "grippa-spa", name: "Grippa Spa", type: t("portfolioTypes.spa") },
    { id: "masa-viva", name: "Masa Viva", type: t("portfolioTypes.pizzeria") },
    { id: "arte-formatti", name: "Arte Formatti", type: t("portfolioTypes.joinery") },
    { id: "terra-nova", name: "Terra Nova", type: t("portfolioTypes.restaurant") },
    { id: "union-du-pain", name: "Union Du Pain", type: t("portfolioTypes.bakery") },
    { id: "hera-verde", name: "Hera Verde", type: t("portfolioTypes.landscaping") },
  ]

  const methodologySteps = [
    { step: "01", title: t("steps.briefing.title"), text: t("steps.briefing.text") },
    { step: "02", title: t("steps.design.title"), text: t("steps.design.text") },
    { step: "03", title: t("steps.development.title"), text: t("steps.development.text") },
    { step: "04", title: t("steps.testDeploy.title"), text: t("steps.testDeploy.text") },
  ]

  return (
    <main className="flex flex-col w-full bg-card text-foreground selection:bg-primary/20">

      {/* HERO SECTION */}
      <section className="relative w-full min-h-[85svh] flex flex-col items-center justify-center overflow-hidden">
        {/* Background image (optimized) */}
        <div className="absolute inset-0 z-0">
          <OptimizedImage src="/images/processodedesenvolvimentowebsite.webp" alt="" fill priority sizes="100vw" className="absolute inset-0" />
          <div className="absolute inset-0 bg-[#0B0C10]/85 md:bg-transparent md:bg-gradient-to-r md:from-[#0B0C10]/95 md:via-[#0B0C10]/80 md:to-[#0B0C10]/60" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center flex flex-col items-center justify-center min-h-[85svh] pt-28 lg:pt-32 pb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <h1 className="font-bold text-5xl lg:text-7xl text-white mb-8 leading-tight drop-shadow-lg">
              {t("heroTitle")} <br />
              <span className="text-primary">{t("heroHighlight")}</span>
            </h1>
            <p className="text-xl text-slate-200 font-medium mb-12 leading-relaxed max-w-2xl mx-auto drop-shadow-md">
              {t("heroDescription")}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-primary hover:bg-primary-hover text-primary-foreground font-bold h-14 px-10 rounded-xl shadow-lg shadow-blue-500/30 text-lg border-0">
                <Link href="/orcamento">
                  {t("requestQuote")} <ArrowRight className="ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 hover:text-white font-bold h-14 px-10 rounded-xl text-lg">
                <Link href="#beneficios">
                  {t("seeBenefits")}
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Smile Curve Separator */}
        <div className="absolute bottom-0 left-0 right-0 z-20 flex items-end justify-center pointer-events-none">
          <div className="flex-1 h-[70px] bg-background -mr-0.5 relative z-20" />
          <div className="relative shrink-0 w-[505px] h-[70px]">
            <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 505.7 70.1" className="block w-full h-full" preserveAspectRatio="none">
              <path className="fill-background" d="M351,32.6c-55.9,30.1-71.4,32.7-98.2,32.7s-42.3-2.6-98.2-32.7S28,0,28,0H0v70.1h28h449.6h28.1V0h-28.1C477.6,0,407,2.5,351,32.6z" />
            </svg>
            <div className="absolute top-[28px] left-1/2 -translate-x-1/2 -translate-y-full">
              <div className="motion-safe:animate-bounce">
                <svg width="20" height="12" viewBox="0 0 20 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 12L0 0H20L10 12Z" fill="#F6F6F6" />
                </svg>
              </div>
            </div>
          </div>
          <div className="flex-1 h-[70px] bg-background -ml-0.5 relative z-20" />
        </div>
        <div className="absolute -bottom-1 left-0 right-0 h-1 bg-background z-30" />
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="w-full py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-link font-bold text-sm uppercase tracking-wider mb-4">
              {t("howBadge")}
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              {t("howTitle")} <span className="text-primary">{t("howHighlight")}</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((item) => (
              <div
                key={item.step}
                className="bg-card p-8 rounded-2xl border border-border shadow-sm group"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="bg-primary/10 text-link w-14 h-14 rounded-xl flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                    {item.icon}
                  </div>
                  <span className="font-bold text-muted-foreground text-lg">{item.step}</span>
                </div>
                <h3 className="font-bold text-xl text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>

          <p className="flex items-center justify-center gap-2 text-center text-muted-foreground mt-10">
            <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
            {t("howFooter")}
          </p>
        </div>
      </section>

      {/* PORTFOLIO SECTION */}
      <section className="w-full py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              {t("portfolioTitle")}
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t("portfolioDescription")}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolio.map((project) => (
              <Link
                key={project.id}
                href={`/portfolio/${project.id}`}
                className="group bg-background rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-xl hover:border-primary/20 transition-[border-color,box-shadow] duration-300"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <Image
                    src={`/images/portfolio/${project.id}/Projeto01.png`}
                    alt={project.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-link font-bold text-xs uppercase tracking-wider mb-3">
                    {project.type}
                  </span>
                  <h3 className="font-bold text-xl text-foreground">{project.name}</h3>
                  <span className="inline-flex items-center gap-1 text-link font-medium mt-2">
                    {t("viewProject")} <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section id="beneficios" className="w-full py-24 bg-background scroll-mt-24 lg:scroll-mt-28">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-link font-bold text-sm uppercase tracking-wider mb-4">
              {t("benefitsBadge")}
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              {t("benefitsTitle")} <span className="text-primary">{t("benefitsHighlight")}</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t("benefitsDescription")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card p-8 rounded-2xl border border-border shadow-sm hover:shadow-xl hover:border-primary/20 transition-[border-color,box-shadow,background-color] duration-300 group"
              >
                <div className="bg-primary/10 text-link w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                  {item.icon}
                </div>
                <h3 className="font-bold text-xl text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* METHODOLOGY SECTION */}
      <section className="w-full py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Steps */}
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-link font-bold text-sm uppercase tracking-wider mb-4">
                {t("processBadge")}
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
                {t("processTitle")} <span className="text-primary">{t("processHighlight")}</span>
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed mb-10">
                {t("processDescription")}
              </p>

              <div className="space-y-6">
                {methodologySteps.map((item, index) => (
                  <div key={index} className="flex gap-5 items-start group">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 text-link font-bold text-lg flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-foreground mb-1">{item.title}</h4>
                      <p className="text-muted-foreground">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual Grid */}
            <div className="relative">
              <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
                <OptimizedImage src="/images/processodedesenvolvimentowebsite.webp" alt={t("processImageAlt")} width={600} height={400} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full mb-2">Next.js + TypeScript</span>
                  <h4 className="font-bold text-xl text-white">{t("performanceTitle")}</h4>
                </div>

                {/* Feature Badge (inside the image so it is never clipped and does not cover the caption) */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-4 right-4 bg-card p-4 rounded-xl shadow-xl border border-border flex items-center gap-3"
                >
                  <div className="bg-green-500/10 p-2 rounded-lg text-green-500">
                    <Smartphone className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold text-foreground">{t("statTitle")}</div>
                    <div className="text-muted-foreground text-xs">{t("statSubtitle")}</div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="w-full py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="bg-[#0B0C10] rounded-[2.5rem] p-6 sm:p-12 md:p-20 relative overflow-hidden text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-[#0076FF]/20 to-transparent" />

            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                {t("ctaTitle")} <span className="text-primary">{t("ctaHighlight")}</span>
              </h2>
              <p className="text-lg text-slate-200 mb-10 leading-relaxed">
                {t("ctaDescription")}
              </p>
              <Button asChild size="lg" className="bg-card text-primary hover:bg-muted font-bold h-auto min-h-14 md:h-16 w-full sm:w-auto whitespace-normal px-6 md:px-12 rounded-xl text-lg md:text-xl shadow-2xl">
                <Link href="/orcamento">{t("startProject")} <ArrowRight className="ml-2" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

    </main>
  )
}

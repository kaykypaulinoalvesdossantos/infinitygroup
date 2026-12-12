"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import {
  ArrowRight,
  Target,
  TrendingUp,
  BarChart3,
  Users,
  Search,
  Megaphone,
  Smartphone,
} from "lucide-react"
import { useTranslations } from "next-intl"
import { Button } from "@/components/ui/button"
import { OptimizedImage } from '@/components/ui/optimized-image'
import { FaMeta, FaGoogle, FaLinkedin, FaTiktok } from "react-icons/fa6"
import { SiGoogleanalytics, SiSemrush, SiHubspot, SiGoogleads } from "react-icons/si"

export default function MarketingPage() {
  const t = useTranslations("MarketingPage")
  const services = [
    { icon: <Target className="h-6 w-6" />, title: t("services.paidTraffic.title"), desc: t("services.paidTraffic.desc") },
    { icon: <Search className="h-6 w-6" />, title: t("services.seo.title"), desc: t("services.seo.desc") },
    { icon: <Users className="h-6 w-6" />, title: t("services.socialMedia.title"), desc: t("services.socialMedia.desc") },
    { icon: <Megaphone className="h-6 w-6" />, title: t("services.inbound.title"), desc: t("services.inbound.desc") },
    { icon: <BarChart3 className="h-6 w-6" />, title: t("services.bi.title"), desc: t("services.bi.desc") },
    { icon: <Smartphone className="h-6 w-6" />, title: t("services.cro.title"), desc: t("services.cro.desc") },
  ]

  const methodology = [
    { step: "01", title: t("methodology.traction.title"), text: t("methodology.traction.text") },
    { step: "02", title: t("methodology.activation.title"), text: t("methodology.activation.text") },
    { step: "03", title: t("methodology.retention.title"), text: t("methodology.retention.text") },
    { step: "04", title: t("methodology.revenue.title"), text: t("methodology.revenue.text") },
  ]

  return (
    <main className="flex flex-col w-full bg-card text-foreground selection:bg-primary/20">

      {/* HERO SECTION */}
      <section className="relative w-full min-h-[85svh] flex flex-col items-center justify-center overflow-hidden">
        {/* Background image (optimized) */}
        <div className="absolute inset-0 z-0">
          <OptimizedImage src="/images/coceitoapp.webp" alt="" fill priority sizes="100vw" className="absolute inset-0" />
          <div className="absolute inset-0 bg-[#0B0C10]/85 md:bg-transparent md:bg-gradient-to-r md:from-[#0B0C10]/95 md:via-[#0B0C10]/80 md:to-[#0B0C10]/60" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center flex flex-col items-center justify-center min-h-[85svh] pt-28 lg:pt-32 pb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <div className="flex justify-center mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 font-medium text-sm">
                <TrendingUp size={16} /> {t("heroBadge")}
              </span>
            </div>

            <h1 className="font-bold text-5xl lg:text-7xl text-white mb-8 leading-tight drop-shadow-lg">
              {t("heroTitle")} <span className="text-primary">{t("heroHighlight")}</span> <br />
              {t("heroTitleEnd")}
            </h1>
            <p className="text-xl text-slate-200 font-medium mb-12 leading-relaxed max-w-2xl mx-auto drop-shadow-md">
              {t("heroDescription")}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-primary hover:bg-primary-hover text-primary-foreground font-bold h-14 px-10 rounded-xl shadow-lg shadow-blue-500/30 text-lg border-0">
                <Link href="/orcamento">
                  {t("heroCta")} <ArrowRight className="ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 hover:text-white font-bold h-14 px-10 rounded-xl text-lg">
                <Link href="#servicos">
                  {t("seeStrategies")}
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

      {/* SERVICES SECTION */}
      <section id="servicos" className="w-full py-24 bg-background scroll-mt-24 lg:scroll-mt-28">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-link font-bold text-sm uppercase tracking-wider mb-4">
              {t("servicesBadge")}
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              {t("servicesTitle")} <span className="text-primary">{t("servicesHighlight")}</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t("servicesDescription")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((item, i) => (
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
                {t("methodologyBadge")}
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
                {t("methodologyTitle")} <span className="text-primary">{t("methodologyHighlight")}</span>
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed mb-10">
                {t("methodologyDescription")}
              </p>

              <div className="space-y-6">
                {methodology.map((item, index) => (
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
              <div className="grid grid-cols-2 gap-4">
                {/* Main Image */}
                <div className="col-span-2 relative h-[280px] rounded-2xl overflow-hidden shadow-xl">
                  <OptimizedImage
                    src="/images/marketing_funnel.png"
                    alt={t("funnelImageAlt")}
                    width={600}
                    height={400}
                    className="w-full h-full object-cover"
                  />

                  <div className="absolute bottom-6 left-6 flex gap-2 z-10">
                    <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full">{t("proofBadge1")}</span>
                    <span className="inline-block px-3 py-1 bg-green-500 text-white text-xs font-bold rounded-full">{t("proofBadge2")}</span>
                  </div>
                </div>

                {/* Stat Card 1 */}
                <div className="bg-background p-6 rounded-2xl border border-border flex flex-col items-center justify-center text-center">
                  <BarChart3 className="w-10 h-10 text-primary mb-2" />
                  <span className="text-sm text-muted-foreground font-medium">{t("statLeads")}</span>
                </div>

                {/* Stat Card 2 */}
                <div className="bg-background p-6 rounded-2xl border border-border flex flex-col items-center justify-center text-center">
                  <TrendingUp className="w-10 h-10 text-primary mb-2" />
                  <span className="text-sm text-muted-foreground font-medium">{t("statScale")}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNOLOGIES SECTION */}
      <section className="w-full py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-8">
              {t("technologiesTitle")} <span className="text-primary">{t("technologiesHighlight")}</span>
            </h2>
            <div className="flex flex-wrap justify-center gap-8 md:gap-12 opacity-80 max-w-4xl mx-auto grayscale hover:grayscale-0 transition-all duration-500">
              <FaMeta size={48} className="text-[#0668E1] md:hover:scale-110 transition-transform" title="Meta Ads" />
              <FaGoogle size={48} className="text-[#EA4335] md:hover:scale-110 transition-transform" title="Google" />
              <SiGoogleads size={48} className="text-[#4285F4] md:hover:scale-110 transition-transform" title="Google Ads" />
              <FaTiktok size={48} className="text-black md:hover:scale-110 transition-transform" title="TikTok" />
              <FaLinkedin size={48} className="text-[#0077B5] md:hover:scale-110 transition-transform" title="LinkedIn" />
              <SiGoogleanalytics size={48} className="text-[#E37400] md:hover:scale-110 transition-transform" title="GA4" />
              <SiSemrush size={48} className="text-[#EC5E06] md:hover:scale-110 transition-transform" title="Semrush" />
              <SiHubspot size={48} className="text-[#FF7A59] md:hover:scale-110 transition-transform" title="HubSpot" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="w-full py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="bg-[#0B0C10] rounded-[2.5rem] p-6 sm:p-12 md:p-20 relative overflow-hidden text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-[#0076FF]/20 to-transparent" />

            <div className="relative z-10 max-w-3xl mx-auto">
              <span className="inline-block px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/90 font-bold text-sm mb-6">
                {t("ctaBadge")}
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                {t("ctaTitle")} <span className="text-primary">{t("ctaHighlight")}</span>
              </h2>
              <p className="text-lg text-slate-200 mb-10 leading-relaxed">
                {t("ctaDescription")}
              </p>
              <Button asChild size="lg" className="bg-card text-primary hover:bg-muted font-bold h-auto min-h-14 md:h-16 w-full sm:w-auto whitespace-normal px-6 md:px-12 rounded-xl text-lg md:text-xl shadow-2xl">
                <Link href="/orcamento">{t("ctaButton")} <ArrowRight className="ml-2" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

    </main>
  )
}

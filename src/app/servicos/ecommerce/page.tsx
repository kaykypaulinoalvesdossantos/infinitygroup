"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import {
  ArrowRight,
  ShoppingCart,
  CreditCard,
  TrendingUp,
  Package,
  Shield,
  Truck,
  CheckCircle2,
} from "lucide-react"
import { useTranslations } from "next-intl"
import { Button } from "@/components/ui/button"
import { OptimizedImage } from '@/components/ui/optimized-image'

export default function EcommercePage() {
  const t = useTranslations("ServiceEcommerce")
  const benefits = [
    { icon: <ShoppingCart className="w-6 h-6" />, title: t("benefits.experience.title"), desc: t("benefits.experience.desc") },
    { icon: <CreditCard className="w-6 h-6" />, title: t("benefits.payments.title"), desc: t("benefits.payments.desc") },
    { icon: <TrendingUp className="w-6 h-6" />, title: t("benefits.scalability.title"), desc: t("benefits.scalability.desc") },
    { icon: <Package className="w-6 h-6" />, title: t("benefits.inventory.title"), desc: t("benefits.inventory.desc") },
    { icon: <Shield className="w-6 h-6" />, title: t("benefits.security.title"), desc: t("benefits.security.desc") },
    { icon: <Truck className="w-6 h-6" />, title: t("benefits.logistics.title"), desc: t("benefits.logistics.desc") },
  ]

  const technologies = [
    { name: "Shopify", desc: t("platforms.shopify.desc") },
    { name: "WooCommerce", desc: t("platforms.woocommerce.desc") },
    { name: "VTEX", desc: t("platforms.vtex.desc") },
    { name: "Magento", desc: t("platforms.magento.desc") },
    { name: "Stripe", desc: t("platforms.stripe.desc") },
    { name: "Mercado Pago", desc: t("platforms.mercadoPago.desc") },
  ]

  const steps = [
    { step: "01", title: t("steps.store.title"), text: t("steps.store.text") },
    { step: "02", title: t("steps.cart.title"), text: t("steps.cart.text") },
    { step: "03", title: t("steps.payment.title"), text: t("steps.payment.text") },
    { step: "04", title: t("steps.delivery.title"), text: t("steps.delivery.text") },
  ]

  return (
    <main className="flex flex-col w-full bg-card text-foreground selection:bg-primary/20">

      {/* HERO SECTION */}
      <section className="relative w-full min-h-[85svh] flex flex-col items-center justify-center overflow-hidden">
        {/* Background image (optimized) */}
        <div className="absolute inset-0 z-0">
          <OptimizedImage src="/images/ecommerce.webp" alt="" fill priority sizes="100vw" className="absolute inset-0" />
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
                  {t("createStore")} <ArrowRight className="ml-2" />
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
                {steps.map((item, index) => (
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
                  <OptimizedImage src="/images/ecommerce.webp" alt={t("processImageAlt")} width={600} height={400} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-6 left-6">
                    <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full mb-2">{t("salesLabel")}</span>
                    <h4 className="font-bold text-2xl text-white">R$ 12.450,00</h4>
                  </div>
                  <div className="absolute top-6 right-6 bg-success text-success-foreground text-sm font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    <TrendingUp size={14} /> +15.3%
                  </div>
                </div>

                {/* Checklist */}
                <div className="bg-background p-6 rounded-2xl border border-border col-span-2">
                  <h4 className="font-bold text-lg text-foreground mb-4">{t("deliverablesTitle")}</h4>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2 text-muted-foreground">
                      <CheckCircle2 className="w-5 h-5 text-green-500" /> {t("deliverUx")}
                    </li>
                    <li className="flex items-center gap-2 text-muted-foreground">
                      <CheckCircle2 className="w-5 h-5 text-green-500" /> {t("deliverCart")}
                    </li>
                    <li className="flex items-center gap-2 text-muted-foreground">
                      <CheckCircle2 className="w-5 h-5 text-green-500" /> {t("deliverAdmin")}
                    </li>
                  </ul>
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
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-link font-bold text-sm uppercase tracking-wider mb-4">
              {t("techBadge")}
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              {t("techTitle")} <span className="text-primary">{t("techHighlight")}</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t("techDescription")}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {technologies.map((tech, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5, scale: 1.02 }}
                className="flex flex-col items-center justify-center p-6 bg-card border border-border rounded-2xl shadow-sm hover:shadow-xl hover:border-primary/20 transition-[border-color,box-shadow,background-color] duration-300 group text-center"
              >
                <span className="font-bold text-foreground group-hover:text-primary transition-colors mb-1">{tech.name}</span>
                <span className="text-xs text-muted-foreground">{tech.desc}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="w-full py-24 bg-card">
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

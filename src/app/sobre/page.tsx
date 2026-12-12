"use client"

import { useRef } from "react"
import { motion } from "framer-motion"
import { ArrowRight, CheckCircle2, BarChart3, Code2, Smartphone, Zap, Cpu, Search, LayoutTemplate, ShieldCheck, Rocket, MessageSquare, Star, Globe, Mail, MapPin, Target, Award, Brain } from "lucide-react"
import { OptimizedImage } from '@/components/ui/optimized-image'
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useTranslations } from "next-intl"

export default function SobrePage() {
  const t = useTranslations("Sobre")
  return (
    <main className="flex flex-col w-full bg-card text-foreground selection:bg-primary/20">

      {/* 1. HERO SECTION - Soluções Enterprise (Full Background Fixed) */}
      <section className="relative w-full min-h-[85svh] flex flex-col items-center justify-center overflow-hidden">
        {/* Full Background Image */}
        <div className="absolute inset-0 z-0">
          <OptimizedImage
            src="/images/crm/dashboard-team.png"
            alt=""
            fill
            priority
            sizes="100vw"
          />
          {/* Gradient Overlay for Text Readability */}
          <div className="absolute inset-0 bg-black/70 md:bg-gradient-to-r md:from-black/80 md:via-black/50 md:to-transparent md:bg-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center pt-28 pb-28 lg:pt-36">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <h1 className="font-bold text-5xl lg:text-7xl text-white mb-6 leading-tight drop-shadow-lg">
              {t("heroTitle")} <span className="text-primary">{t("heroBrand")}</span>
            </h1>
            <p className="text-lg md:text-2xl text-foreground-subtle font-medium mb-10 leading-relaxed drop-shadow-md max-w-3xl mx-auto">
              {t("heroText")}</p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary-hover text-primary-foreground font-bold h-14 px-10 rounded-xl shadow-lg shadow-blue-500/20 text-lg border-0">
                <Link href="#jornada">{t("ctaJourney")}</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 hover:text-white hover:border-white/40 font-bold h-14 px-10 rounded-xl text-lg transition-all">
                <Link href="/orcamento">{t("ctaExpert")}</Link>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* THE "SMILE" CURVE SEPARATOR */}
        <div className="absolute bottom-0 left-0 right-0 z-20 flex items-end justify-center pointer-events-none">
          {/* Left Filler */}
          <div className="flex-1 h-[70px] bg-background mr-[-1px]" />

          {/* The Curve Itself */}
          <div className="relative shrink-0 w-[505px] h-[70px] pointer-events-auto z-10">
            <a href="#idealizador" aria-label={t("skipToContent")} className="block relative w-full h-full">
              <svg
                version="1.1"
                xmlns="http://www.w3.org/2000/svg"
                x="0px"
                y="0px"
                viewBox="0 0 505.7 70.1"
                className="w-[101%] h-full ml-[-0.5%]"
                preserveAspectRatio="none"
              >
                <path
                  className="fill-background"
                  d="M351,32.6c-55.9,30.1-71.4,32.7-98.2,32.7s-42.3-2.6-98.2-32.7S28,0,28,0H0v70.1h28h449.6h28.1V0h-28.1C477.6,0,407,2.5,351,32.6z"
                />
              </svg>
              {/* Bouncing Arrow Indicator (outer element keeps centering, inner element animates) */}
              <div className="absolute top-[28px] left-1/2 -translate-x-1/2 -translate-y-full">
                <div className="motion-safe:animate-bounce">
                  <svg width="20" height="12" viewBox="0 0 20 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10 12L0 0H20L10 12Z" fill="#F6F6F6" />
                  </svg>
                </div>
              </div>
            </a>
          </div>

          {/* Right Filler */}
          <div className="flex-1 h-[70px] bg-background ml-[-1px]" />
        </div>
      </section>

      {/* 2. O IDEALIZADOR (Founder Section) */}
      <section id="idealizador" className="w-full py-24 bg-background scroll-mt-24 lg:scroll-mt-28">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary font-bold uppercase tracking-widest text-sm mb-2 block">{t("founderEyebrow")}</span>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-8">
                {t("founderTitlePrefix")} <span className="text-primary">{t("founderTitleHighlight")}</span>
              </h2>

              <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                <p>
                  {t("founderP1Before")} <strong className="text-foreground">Kayky Paulino</strong>{t("founderP1After")}
                </p>
                <p>
                  {t("founderP2")}</p>
                <p>
                  {t("founderP3")}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                <SkillCard icon={<Code2 />} label="Full-Stack Developer" />
                <SkillCard icon={<Brain />} label={t("skillArchitect")} />
                <SkillCard icon={<Rocket />} label={t("skillStrategist")} />
                <SkillCard icon={<Award />} label={t("skillInnovation")} />
              </div>
            </motion.div>

            {/* Founder Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative flex justify-center"
            >
              <div className="relative w-full max-w-[500px] aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <OptimizedImage
                  src="/images/kayky.webp"
                  alt={t("founderAlt")}
                  width={600}
                  height={800}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8 pt-20">
                  <p className="text-white font-bold text-xl">Kayky Paulino</p>
                  <p className="text-primary font-medium">{t("founderRole")}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. NOSSA JORNADA (Timeline) */}
      <section id="jornada" className="w-full py-24 bg-card relative overflow-hidden scroll-mt-24 lg:scroll-mt-28">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12 md:mb-20">
            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-2 block">{t("journeyEyebrow")}</span>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">{t("journeyTitle")}</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {t("journeyText")}</p>
          </div>

          <div className="max-w-4xl mx-auto space-y-12 relative">
            {/* Line centered on the 48px node (node starts at 16px + mx-4, center = 40px) */}
            <div className="absolute left-[38px] md:left-1/2 top-0 bottom-0 w-1 bg-muted md:-translate-x-1/2 rounded-full" />

            <TimelineItem year="2022" title={t("timeline.2022.title")} desc={t("timeline.2022.desc")} />
            <TimelineItem year="2023" title={t("timeline.2023.title")} desc={t("timeline.2023.desc")} right />
            <TimelineItem year="2024" title={t("timeline.2024.title")} desc={t("timeline.2024.desc")} />
            <TimelineItem year="2025" title={t("timeline.2025.title")} desc={t("timeline.2025.desc")} right />
            <TimelineItem year="2026" title={t("timeline.2026.title")} desc={t("timeline.2026.desc")} active />
          </div>
        </div>
      </section>

      {/* 4. CORPORATE DNA */}
      <section className="w-full py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-primary font-bold uppercase tracking-widest text-sm block mb-2">{t("cultureEyebrow")}</span>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">{t("dnaTitle")}</h2>
            <p className="text-muted-foreground text-lg">{t("dnaSubtitle")}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Mission & Vision */}
            <div className="space-y-6">
              <DNA_Card title={t("dna.mission.title")} text={t("dna.mission.text")} icon={<Rocket className="text-primary" />} />
              <DNA_Card title={t("dna.vision.title")} text={t("dna.vision.text")} icon={<Target className="text-[#6E00FF]" />} />
            </div>

            {/* Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <ValueBox title={t("values.trust.title")} desc={t("values.trust.desc")} />
              <ValueBox title={t("values.innovation.title")} desc={t("values.innovation.desc")} />
              <ValueBox title={t("values.quality.title")} desc={t("values.quality.desc")} />
              <ValueBox title={t("values.customer.title")} desc={t("values.customer.desc")} />
            </div>
          </div>
        </div>
      </section>


      {/* 6. IMPACT & CTA */}
      <section className="w-full py-20 md:py-32 relative bg-[#0B0C10] overflow-hidden">
        <div className="absolute inset-0 opacity-20 filter grayscale mix-blend-overlay">
          <OptimizedImage
            src="/images/products-hero-bg.png"
            alt=""
            fill
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0076FF]/90 to-[#0B0C10]/90" />

        <div className="container mx-auto px-4 relative z-10 text-center text-white">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">{t("ctaTitle")}</h2>
          <p className="text-xl text-white/90 mb-10 max-w-3xl mx-auto">
            {t("ctaText")}</p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Button asChild size="lg" className="bg-card text-primary hover:bg-muted font-bold h-14 px-10 rounded-xl text-lg shadow-xl">
              <Link href="/orcamento">{t("ctaExpert")}</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="!bg-transparent border border-white text-white hover:!bg-white/15 hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0C10] font-bold h-14 px-10 rounded-xl text-lg">
              <Link href="/portfolio">{t("ctaProjects")}</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 7. DEPOIMENTOS (Keep existing testimonials as social proof) */}
      <section className="w-full py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <TestimonialCard
              quote={t("testimonials.first.quote")}
              author={t("testimonials.first.author")}
              role={t("testimonials.first.role")}
            />
            <TestimonialCard
              quote={t("testimonials.second.quote")}
              author={t("testimonials.second.author")}
              role={t("testimonials.second.role")}
            />
            <TestimonialCard
              quote={t("testimonials.third.quote")}
              author={t("testimonials.third.author")}
              role={t("testimonials.third.role")}
            />
          </div>
        </div>
      </section>

      {/* 8. FOOTER REMOVED - Usage of Global Footer */}

    </main>
  )
}

// ----------------------------------------------------------------------
// SUB-COMPONENTS
// ----------------------------------------------------------------------

function SkillCard({ icon, label }: { icon: any, label: string }) {
  return (
    <div className="flex items-center gap-3 bg-card border border-input p-4 rounded-xl shadow-sm hover:border-primary hover:shadow-md transition-all group">
      <div className="text-primary">
        {icon}
      </div>
      <span className="text-foreground font-bold text-sm tracking-wide">{label}</span>
    </div>
  )
}

function TimelineItem({ year, title, desc, right = false, active = false, future = false }: { year: string, title: string, desc: string, right?: boolean, active?: boolean, future?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: right ? 30 : -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className={`flex items-center justify-between w-full md:gap-8 ${right ? 'md:flex-row-reverse' : ''}`}
    >
      <div className="hidden md:block flex-1" /> {/* Spacer */}

      {/* Center Node */}
      <div className="relative flex-shrink-0 z-10 mx-4 md:mx-0">
        <div className={`w-12 h-12 rounded-full border-4 ${active ? 'border-primary bg-card' : (future ? 'border-purple-500 bg-card' : 'border-input bg-card')} flex items-center justify-center shadow-lg relative`}>
          <div className={`w-3 h-3 rounded-full ${active ? 'bg-primary' : (future ? 'bg-purple-500' : 'bg-slate-300')}`} />
        </div>
      </div>

      <div className="flex-1 pb-8 md:pb-0">
        <div className={`p-6 md:p-8 rounded-2xl border ${active ? 'bg-info border-primary/20 shadow-lg' : (future ? 'bg-purple-50 border-purple-200' : 'bg-card border-border shadow-md')} relative md:hover:-translate-y-1 transition-transform duration-300`}>
          <div className="flex items-center gap-3 mb-2">
            <span className={`text-sm font-bold px-3 py-1 rounded-full ${active ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>{year}</span>
            <h3 className={`font-bold text-xl ${active ? 'text-primary' : 'text-foreground'}`}>{title}</h3>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
        </div>
      </div>
    </motion.div>
  )
}

function DNA_Card({ title, text, icon }: { title: string, text: string, icon: any }) {
  return (
    <div className="p-8 rounded-3xl bg-card border border-input shadow-lg hover:shadow-xl hover:border-primary/30 transition-all group">
      <div className="mb-6 p-4 rounded-xl bg-background w-fit group-hover:bg-primary/10 transition-colors">{icon}</div>
      <h3 className="font-bold uppercase tracking-widest text-primary text-sm mb-4">{title}</h3>
      <p className="text-xl text-foreground font-bold leading-relaxed">“{text}”</p>
    </div>
  )
}

function ValueBox({ title, desc }: { title: string, desc: string }) {
  return (
    <div className="p-6 rounded-2xl bg-card border border-input hover:border-primary hover:shadow-md transition-all">
      <div className="w-2 h-2 rounded-full bg-primary mb-4" />
      <h4 className="text-foreground font-bold mb-2">{title}</h4>
      <p className="text-sm text-muted-foreground">{desc}</p>
    </div>
  )
}

function TestimonialCard({ quote, author, role }: { quote: string, author: string, role: string }) {
  return (
    <div className="bg-background p-8 rounded-2xl relative">
      <div className="flex gap-1 text-yellow-400 mb-4">
        <Star size={16} fill="currentColor" />
        <Star size={16} fill="currentColor" />
        <Star size={16} fill="currentColor" />
        <Star size={16} fill="currentColor" />
        <Star size={16} fill="currentColor" />
      </div>
      <p className="text-muted-foreground italic mb-6 leading-relaxed">“{quote}”</p>
      <div>
        <h4 className="font-bold text-foreground">{author}</h4>
        <p className="text-sm text-primary">{role}</p>
      </div>
    </div>
  )
}

"use client"

import { motion } from "framer-motion"
import { CheckCircle2 } from "lucide-react"
import { useTranslations } from "next-intl"

export default function ProcessSection() {
    const t = useTranslations("ProcessSection")
    const steps = t.raw("steps") as { number: string; title: string; description: string }[]

    return (
        <section className="section-premium bg-card">
            <div className="container-premium">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center mb-12 md:mb-20 max-w-3xl mx-auto"
                >
                    <div className="line-premium mx-auto mb-6" />
                    <h2 className="text-h2 text-foreground mb-6">
                        {t("title")}
                    </h2>
                    <p className="text-body-lg text-muted-foreground">
                        {t("description")}
                    </p>
                </motion.div>

                {/* Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.08 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -2 }}
                            className="card-gradient group"
                        >
                            {/* Number with check */}
                            <div className="relative inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-primary-hover text-primary-foreground font-bold text-lg mb-5 md:group-hover:scale-110 transition-transform duration-200">
                                {step.number}
                                <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#10B981] flex items-center justify-center ring-2 ring-white">
                                    <CheckCircle2 className="h-4 w-4 text-white" />
                                </div>
                            </div>

                            <h3 className="text-xl font-semibold text-foreground mb-3">
                                {step.title}
                            </h3>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    viewport={{ once: true }}
                    className="mt-10 md:mt-16 text-center"
                >
                    <div className="inline-flex max-w-full text-left items-center gap-3 px-6 py-3 rounded-2xl glass-premium">
                        <div className="dot-premium pulse-premium shrink-0" />
                        <span className="text-label text-link">
                            {t("liveTracking")}
                        </span>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

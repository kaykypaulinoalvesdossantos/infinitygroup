"use client"

import Link from "next/link"
import { Code2, Globe, Smartphone, Zap, Lightbulb, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"
import { useTranslations } from "next-intl"

export default function ServicesSection() {
    const t = useTranslations("ServicesSection")
    const services = [
        { icon: <Code2 className="h-8 w-8" />, key: "software", link: "/servicos/desenvolvimento-software" },
        { icon: <Globe className="h-8 w-8" />, key: "web", link: "/servicos/aplicativos-celular" },
        { icon: <Zap className="h-8 w-8" />, key: "automation", link: "/servicos/automacoes" },
        { icon: <Smartphone className="h-8 w-8" />, key: "ecommerce", link: "/servicos/ecommerce" },
        { icon: <Lightbulb className="h-8 w-8" />, key: "consulting", link: "/servicos/consultoria" },
    ]

    return (
        <section className="bg-card py-24">
            <div className="container-corporate">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center mb-16 max-w-3xl mx-auto"
                >
                    <h2 className="text-4xl font-bold text-foreground mb-4">
                        {t("title")}
                    </h2>
                    <p className="text-xl text-muted-foreground">
                        {t("subtitle")}
                    </p>
                </motion.div>

                {/* Grid de Serviços */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <Link href={service.link}>
                                <div className="bg-card border border-border rounded-2xl p-6 h-full hover:border-primary/50 hover:shadow-xl transition-all duration-300 group">
                                    {/* Icon */}
                                    <div className="w-14 h-14 rounded-xl bg-info text-info-foreground flex items-center justify-center mb-5 group-hover:bg-primary-hover group-hover:text-primary-foreground transition-colors duration-300">
                                        {service.icon}
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-link transition-colors">
                                        {t(`services.${service.key}.title`)}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-base text-muted-foreground mb-4 leading-relaxed">
                                        {t(`services.${service.key}.description`)}
                                    </p>

                                    {/* Link */}
                                    <div className="flex items-center gap-2 text-[#1E40AF] font-medium text-sm">
                                        {t("learnMore")}
                                        <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

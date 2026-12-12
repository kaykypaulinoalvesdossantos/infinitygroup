"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, ExternalLink } from "lucide-react"
import Image from "next/image"
import { useTranslations } from "next-intl"

export default function PortfolioSection() {
    const t = useTranslations("PortfolioSection")
    const projects = [
        { id: 1, image: "/portfolio/project-1.jpg" },
        { id: 2, image: "/portfolio/project-2.jpg" },
        { id: 3, image: "/portfolio/project-3.jpg" }
    ]

    return (
        <section id="portfolio" className="corporate-section-white section-padding">
            <div className="container-corporate relative z-10">
                {/* Header da Seção */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16 sm:mb-20"
                >
                    <h2 className="text-4xl font-bold text-corporate-black mb-6">
                        {t("title")}
                    </h2>
                    <p className="text-lg text-corporate-textGray max-w-2xl mx-auto">
                        {t("subtitle")}
                    </p>
                </motion.div>

                {/* Grid de Projetos */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <Link href={`/portfolio/${project.id}`}>
                                <div className="corporate-card-light h-full group p-0 overflow-hidden">
                                    {/* Imagem (placeholder por enquanto) */}
                                    <div className="h-48 bg-gradient-to-br from-corporate-blue/5 to-corporate-blueLight/10 border-b border-corporate-mediumGray flex items-center justify-center">
                                        <div className="text-corporate-blue text-sm font-medium">{t(`projects.${project.id}.industry`)}</div>
                                    </div>

                                    {/* Conteúdo */}
                                    <div className="p-6">
                                        <h3 className="text-xl font-semibold text-corporate-black mb-3 group-hover:text-corporate-blue transition-colors">
                                            {t(`projects.${project.id}.title`)}
                                        </h3>

                                        <div className="space-y-3 mb-4">
                                            <div>
                                                <div className="text-xs font-medium text-corporate-textLight uppercase tracking-wide mb-1">{t("challenge")}</div>
                                                <p className="text-sm text-corporate-textGray">{t(`projects.${project.id}.challenge`)}</p>
                                            </div>

                                            <div>
                                                <div className="text-xs font-medium text-corporate-textLight uppercase tracking-wide mb-1">{t("solution")}</div>
                                                <p className="text-sm text-corporate-textGray">{t(`projects.${project.id}.solution`)}</p>
                                            </div>

                                            <div className="pt-3 border-t border-corporate-mediumGray">
                                                <div className="text-xs font-medium text-corporate-textLight uppercase tracking-wide mb-1">{t("result")}</div>
                                                <p className="text-sm font-semibold text-corporate-blue">{t(`projects.${project.id}.result`)}</p>
                                            </div>
                                        </div>

                                        {/* Link */}
                                        <div className="flex items-center gap-2 text-corporate-blue text-sm font-medium">
                                            {t("viewCase")}
                                            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* CTA para ver mais */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="text-center mt-12"
                >
                    <Link
                        href="/portfolio"
                        className="inline-flex items-center gap-2 text-corporate-text hover:text-corporate-blue transition-colors font-medium"
                    >
                        {t("viewAll")}
                        <ExternalLink className="h-4 w-4" />
                    </Link>
                </motion.div>
            </div>
        </section>
    )
}

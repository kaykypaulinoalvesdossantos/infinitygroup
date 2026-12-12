"use client"

import { motion } from "framer-motion"
import { FileText, TrendingUp, Lightbulb, ArrowRight } from "lucide-react"
import Link from "next/link"
import { useTranslations } from "next-intl"

export default function ContentSection() {
    const t = useTranslations("ContentSection")
    const articles = [
        { icon: <Lightbulb className="h-6 w-6" />, key: "insights" },
        { icon: <FileText className="h-6 w-6" />, key: "security" },
        { icon: <TrendingUp className="h-6 w-6" />, key: "scalability" },
    ]

    return (
        <section className="corporate-section-white section-padding">
            <div className="container-corporate">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <p className="text-sm font-semibold text-corporate-blue uppercase tracking-wide mb-2">
                        {t("eyebrow")}
                    </p>
                    <h2 className="text-4xl lg:text-5xl font-bold text-corporate-black mb-4">
                        {t("title")}
                    </h2>
                    <p className="text-xl text-corporate-textGray max-w-2xl mx-auto">
                        {t("subtitle")}
                    </p>
                </motion.div>

                {/* Grid de Artigos */}
                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {articles.map((article, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <Link href="#" className="group block">
                                <div className="corporate-card-light h-full space-y-4">
                                    {/* Icon */}
                                    <div className="w-12 h-12 rounded-xl bg-corporate-blueBg flex items-center justify-center text-corporate-blue group-hover:bg-corporate-blue group-hover:text-white transition-colors duration-300">
                                        {article.icon}
                                    </div>

                                    {/* Category */}
                                    <span className="inline-block text-xs font-semibold text-corporate-blue uppercase tracking-wide">
                                        {t(`articles.${article.key}.category`)}
                                    </span>

                                    {/* Title */}
                                    <h3 className="text-xl font-semibold text-corporate-black group-hover:text-corporate-blue transition-colors">
                                        {t(`articles.${article.key}.title`)}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-base text-corporate-textGray leading-relaxed">
                                        {t(`articles.${article.key}.description`)}
                                    </p>

                                    {/* CTA */}
                                    <div className="flex items-center gap-2 text-corporate-blue text-sm font-medium pt-2">
                                        {t("readArticle")}
                                        <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* Footer Note */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="text-center text-sm text-corporate-textLight mt-12"
                >
                    {t("footerNote")}
                </motion.p>
            </div>
        </section>
    )
}

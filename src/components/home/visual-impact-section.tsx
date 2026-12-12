"use client"

import { motion } from "framer-motion"
import { useTranslations } from "next-intl"

export default function VisualImpactSection() {
    const t = useTranslations("VisualImpactSection")
    return (
        <section className="corporate-section-white section-padding">
            <div className="container-corporate">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
                    {/* Imagem à Esquerda */}
                    <motion.div
                        initial={{ opacity: 0, x: -24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="aspect-[4/3] rounded-xl overflow-hidden border border-corporate-mediumGray shadow-corporate-lg">
                            {/* Placeholder para foto corporativa */}
                            <div className="w-full h-full bg-gradient-to-br from-corporate-blue/5 via-white to-corporate-blueLight/5 flex items-center justify-center">
                                <div className="text-center p-8">
                                    <div className="text-8xl mb-4">💼</div>
                                    <p className="text-corporate-textGray font-medium text-lg">
                                        {t("placeholderLine1")}<br />{t("placeholderLine2")}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Elemento decorativo */}
                        <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-corporate-blue/5 rounded-xl -z-10" />
                    </motion.div>

                    {/* Conteúdo à Direita */}
                    <motion.div
                        initial={{ opacity: 0, x: 24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <div>
                            <p className="text-sm font-semibold text-corporate-blue uppercase tracking-wide mb-2">
                                {t("eyebrow")}
                            </p>
                            <h2 className="text-4xl lg:text-5xl font-bold text-corporate-black leading-tight">
                                {t("title")}
                            </h2>
                        </div>

                        <p className="text-lg text-corporate-textGray leading-relaxed">
                            {t.rich("paragraph1", { strong: (chunks) => <strong className="text-corporate-black">{chunks}</strong> })}
                        </p>

                        <p className="text-lg text-corporate-textGray leading-relaxed">
                            {t("paragraph2")}
                        </p>

                        {/* Stats inline */}
                        <div className="grid grid-cols-2 gap-6 pt-6">
                            <div className="p-5 rounded-xl bg-corporate-lightGray border border-corporate-mediumGray">
                                <div className="text-3xl font-bold text-corporate-blue mb-1">100%</div>
                                <div className="text-sm text-corporate-textGray">{t("customLabel")}</div>
                            </div>
                            <div className="p-5 rounded-xl bg-corporate-lightGray border border-corporate-mediumGray">
                                <div className="text-3xl font-bold text-corporate-blue mb-1">24/7</div>
                                <div className="text-sm text-corporate-textGray">{t("supportLabel")}</div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

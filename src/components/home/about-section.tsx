"use client"

import { motion } from "framer-motion"
import { Target, Eye, Heart } from "lucide-react"
import { useTranslations } from "next-intl"

export default function AboutSection() {
    const t = useTranslations("AboutSection")
    const values = [
        { icon: <Target className="h-6 w-6" />, key: "mission" },
        { icon: <Eye className="h-6 w-6" />, key: "vision" },
        { icon: <Heart className="h-6 w-6" />, key: "values" }
    ]

    return (
        <section className="corporate-section-gray section-padding">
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
                </motion.div>

                {/* Layout  em 2 colunas */}
                <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
                    {/* Texto Principal */}
                    <motion.div
                        initial={{ opacity: 0, x: -24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <p className="text-lg text-corporate-textGray leading-relaxed">
                            {t.rich("intro1", { hl: (chunks) => <span className="text-corporate-black font-semibold">{chunks}</span> })}
                        </p>

                        <p className="text-lg text-corporate-textGray leading-relaxed">
                            {t("intro2")}
                        </p>

                        {/* Estatísticas Inline */}
                        <div className="grid grid-cols-2 gap-6 pt-6">
                            <div>
                                <div className="text-3xl font-bold text-corporate-blue mb-1">+10</div>
                                <div className="text-sm text-corporate-textLight">{t("projectsDelivered")}</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-corporate-blue mb-1">100%</div>
                                <div className="text-sm text-corporate-textLight">{t("focusB2B")}</div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Missão, Visão, Valores */}
                    <motion.div
                        initial={{ opacity: 0, x: 24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        {values.map((value, index) => (
                            <div
                                key={index}
                                className="corporate-card-light"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-corporate-blue/10 border border-corporate-blue/20 flex items-center justify-center flex-shrink-0">
                                        <div className="text-corporate-blue">
                                            {value.icon}
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-corporate-black mb-2">
                                            {t(`valuesList.${value.key}.title`)}
                                        </h3>
                                        <p className="text-base text-corporate-textGray leading-relaxed">
                                            {t(`valuesList.${value.key}.description`)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Destaques de Diferenciais */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="mt-20 grid md:grid-cols-4 gap-8 max-w-5xl mx-auto"
                >
                    {["customProjects", "ongoingSupport", "experiencedTeam", "solidProcesses"].map((key, index) => (
                        <div key={index} className="text-center">
                            <div className="w-3 h-3 rounded-full bg-corporate-blue mx-auto mb-3" />
                            <div className="text-corporate-black font-semibold mb-1">{t(`highlights.${key}.label`)}</div>
                            <div className="text-sm text-corporate-textLight">{t(`highlights.${key}.description`)}</div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}

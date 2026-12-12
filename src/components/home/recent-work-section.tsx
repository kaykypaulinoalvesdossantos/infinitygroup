"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { useTranslations } from "next-intl"
import { OptimizedImage } from "@/components/ui/optimized-image"

const PROJECTS = [
    { id: "noble-smoke", name: "Noble Smoke" },
    { id: "union-du-pain", name: "Union Du Pain" },
    { id: "grippa-spa", name: "Grippa Spa" },
    { id: "masa-viva", name: "Masa Viva" },
    { id: "arte-formatti", name: "Arte Formatti" },
    { id: "terra-nova", name: "Terra Nova Restaurante" },
]

export default function RecentWorkSection() {
    const t = useTranslations("RecentWork")

    return (
        <section className="section-premium">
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
                        {t("subtitle")}
                    </p>
                </motion.div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {PROJECTS.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.08 }}
                            viewport={{ once: true }}
                            className="h-full"
                        >
                            <Link
                                href={`/portfolio/${project.id}`}
                                className="card-premium group flex flex-col h-full overflow-hidden p-0"
                            >
                                <div className="relative aspect-[4/3] w-full bg-muted">
                                    <OptimizedImage
                                        src={`/images/portfolio/${project.id}/Projeto01.png`}
                                        alt={project.name}
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        className="transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <div className="p-6">
                                    <div className="font-semibold text-foreground mb-1">
                                        {project.name}
                                    </div>
                                    <div className="text-label text-muted-foreground">
                                        {t(`types.${project.id}`)}
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <Link href="/portfolio" className="btn-premium group/btn inline-flex justify-center py-4 px-8 text-base">
                        <span>{t("viewAll")}</span>
                        <ArrowRight className="h-5 w-5 md:group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </div>
        </section>
    )
}

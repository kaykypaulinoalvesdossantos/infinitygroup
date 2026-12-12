"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Quote, Star } from "lucide-react"
import { useTranslations } from "next-intl"

type Testimonial = {
    quote: string
    author: string
    role: string
    company?: string
    image?: string
    initials?: string
    rating: number
}

export default function TestimonialsSection() {
    const t = useTranslations("TestimonialsSection")
    const testimonials: Testimonial[] = [
        {
            quote: t("quote1"),
            author: "Auro Cedro Cruz",
            role: t("role1"),
            company: "ACC Telecom",
            image: "/images/testemuinho-home/acctelecom.avif",
            rating: 5
        },
        {
            quote: t("quote2"),
            author: "Emilie Banko",
            role: t("role2"),
            company: "Espaço Emilie Banko",
            image: "/images/testemuinho-home/emili.avif",
            rating: 5
        },
        {
            quote: t("quote3"),
            author: "BKO Consultoria",
            role: t("role3"),
            initials: "BK",
            rating: 5
        },
        {
            quote: t("quote4"),
            author: "Biomagistral",
            role: t("role4"),
            initials: "BM",
            rating: 5
        }
    ]

    return (
        <section className="section-premium bg-gray-premium">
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

                {/* Grid: 2x2 on desktop, 1 column on mobile */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.author}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            whileHover={{ y: -2 }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="card-premium flex flex-col h-full"
                        >
                            {/* Rating stars */}
                            <div className="flex gap-1 mb-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="h-4 w-4 fill-[#2563EB] text-link" />
                                ))}
                            </div>

                            {/* Quote */}
                            <Quote className="h-10 w-10 text-link/20 mb-4" />

                            {/* Text */}
                            <p className="text-base text-muted-foreground leading-relaxed mb-6 flex-1">
                                “{testimonial.quote}”
                            </p>

                            {/* Author */}
                            <div className="flex items-center gap-4 pt-5 border-t border-border">
                                {testimonial.image ? (
                                    <Image
                                        src={testimonial.image}
                                        alt={testimonial.author}
                                        width={48}
                                        height={48}
                                        className="h-12 w-12 shrink-0 rounded-full object-cover"
                                    />
                                ) : (
                                    <div
                                        aria-hidden="true"
                                        className="h-12 w-12 shrink-0 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm"
                                    >
                                        {testimonial.initials}
                                    </div>
                                )}
                                <div>
                                    <div className="font-semibold text-foreground mb-1">
                                        {testimonial.author}
                                    </div>
                                    <div className="text-label text-muted-foreground">
                                        {testimonial.company
                                            ? `${testimonial.role} • ${testimonial.company}`
                                            : testimonial.role}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

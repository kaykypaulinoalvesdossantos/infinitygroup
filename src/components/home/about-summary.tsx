
"use client"

import Link from "next/link"
import Image from "next/image"
import { useTranslations } from "next-intl"

export default function AboutSummary() {
    const t = useTranslations("AboutSummary")
    return (
        <section id="about-summary" className="w-full py-14 md:py-20 lg:py-28 bg-muted">
            <div className="container-premium">

                {/* Main Headline (Mobile centered, Desktop left) */}
                <div className="mb-12 lg:mb-16 text-center lg:text-left">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground uppercase tracking-tight max-w-4xl">
                        {t.rich("headline", { hl: (chunks) => <span className="text-link">{chunks}</span> })}
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    {/* Left Column: Image/Video Placeholder */}
                    <div className="relative group cursor-pointer w-full aspect-video lg:aspect-auto lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                        {/* Image */}
                        <Image
                            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
                            alt={t("imageAlt")}
                            fill
                            sizes="(max-width: 1023px) 100vw, 50vw"
                            className="object-cover transition-transform duration-700 md:group-hover:scale-105"
                        />

                        {/* Overlay Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-transparent to-transparent opacity-90" />

                        {/* Play Button & Text */}


                        {/* Decorative Side Element (TOTVS style) */}
                        <div className="absolute top-0 right-0 h-full w-4 sm:w-6 bg-primary/80 mix-blend-multiply" />
                    </div>

                    {/* Right Column: Text Content */}
                    <div className="space-y-8">
                        <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                            <p>
                                {t.rich("intro", { strong: (chunks) => <strong>{chunks}</strong> })}
                            </p>

                            <p>
                                {t.rich("p2", { hl: (chunks) => <span className="text-foreground font-bold">{chunks}</span> })}
                            </p>

                            <p>
                                {t("p3")}
                            </p>

                            <p>
                                {t("p4")}
                            </p>
                        </div>

                        <div className="pt-4">
                            <p className="text-foreground font-bold text-lg mb-6">
                                {t("closing")}
                            </p>

                            <Link
                                href="/sobre"
                                className="inline-flex items-center text-link font-bold tracking-wider uppercase hover:text-[#1E40AF] transition-colors border-b-2 border-[#2563EB] pb-1 hover:border-[#1E40AF]"
                            >
                                {t("cta")}
                            </Link>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

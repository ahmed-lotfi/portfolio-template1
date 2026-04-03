"use client";

import { useTranslations } from "next-intl";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/animations/ScrollReveal";
import { experienceItems } from "@/data/experience";
import { Briefcase, Award } from "lucide-react";

export default function Experience() {
    const t = useTranslations("experience");

    return (
        <section id="experience" className="section-padding bg-surface-50/50 dark:bg-surface-900/20">
            <div className="container-custom">
                <SectionHeading title={t("title")} subtitle={t("subtitle")} />

                <div className="max-w-3xl mx-auto relative">
                    {/* Timeline line */}
                    <div className="absolute top-0 bottom-0 start-[23px] md:start-1/2 w-px bg-gradient-to-b from-primary-500/50 via-primary-500/20 to-transparent" />

                    {experienceItems.map((item, index) => (
                        <ScrollReveal
                            key={item.id}
                            delay={index * 0.15}
                            direction={index % 2 === 0 ? "left" : "right"}
                        >
                            <div
                                className={`relative flex flex-col md:flex-row gap-8 mb-12 last:mb-0 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                                    }`}
                            >
                                {/* Timeline dot */}
                                <div className="absolute start-[15px] md:start-1/2 md:-translate-x-1/2 top-2 w-4 h-4 rounded-full bg-primary-500 border-4 border-white dark:border-surface-950 shadow-lg shadow-primary-500/30 z-10" />

                                {/* Content card */}
                                <div
                                    className={`ms-12 md:ms-0 md:w-[calc(50%-2rem)] ${index % 2 === 0 ? "md:text-end" : ""
                                        }`}
                                >
                                    <div className="glass rounded-2xl p-6 hover:shadow-xl hover:shadow-primary-500/5 dark:hover:shadow-primary-500/10 transition-all duration-300">
                                        <span className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 dark:text-primary-400 mb-3">
                                            <Briefcase size={14} />
                                            {t(`items.${item.translationKey}.period`)}
                                        </span>

                                        <h3 className="text-lg font-bold text-surface-900 dark:text-surface-100 mb-1">
                                            {t(`items.${item.translationKey}.role`)}
                                        </h3>

                                        <p className="text-sm font-medium text-primary-600/80 dark:text-primary-400/80 mb-3">
                                            {t(`items.${item.translationKey}.company`)}
                                        </p>

                                        <p className="text-sm text-surface-500 dark:text-surface-400 leading-relaxed mb-4">
                                            {t(`items.${item.translationKey}.description`)}
                                        </p>

                                        <div
                                            className={`flex items-start gap-2 ${index % 2 === 0 ? "md:justify-end" : ""
                                                }`}
                                        >
                                            <Award
                                                size={14}
                                                className="text-primary-500 mt-0.5 shrink-0"
                                            />
                                            <p className="text-xs text-surface-400 dark:text-surface-500">
                                                {t(`items.${item.translationKey}.achievements`)}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

"use client";

import { useTranslations } from "next-intl";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/animations/ScrollReveal";
import Card from "@/components/ui/Card";
import { Lightbulb, Target } from "lucide-react";

export default function About() {
    const t = useTranslations("about");

    return (
        <section id="about" className="section-padding">
            <div className="container-custom">
                <SectionHeading title={t("title")} subtitle={t("subtitle")} />

                <div className="max-w-4xl mx-auto space-y-8">
                    <ScrollReveal>
                        <p className="text-lg leading-relaxed text-surface-600 dark:text-surface-300 text-center">
                            {t("summary")}
                        </p>
                    </ScrollReveal>

                    <div className="grid md:grid-cols-2 gap-6 mt-12">
                        <ScrollReveal delay={0.1}>
                            <Card className="h-full">
                                <div className="flex items-start gap-4">
                                    <div className="p-3 rounded-xl bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 shrink-0">
                                        <Lightbulb size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-100 mb-3">
                                            {t("mindset_title")}
                                        </h3>
                                        <p className="text-surface-500 dark:text-surface-400 leading-relaxed">
                                            {t("mindset")}
                                        </p>
                                    </div>
                                </div>
                            </Card>
                        </ScrollReveal>

                        <ScrollReveal delay={0.2}>
                            <Card className="h-full">
                                <div className="flex items-start gap-4">
                                    <div className="p-3 rounded-xl bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 shrink-0">
                                        <Target size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-100 mb-3">
                                            {t("approach_title")}
                                        </h3>
                                        <p className="text-surface-500 dark:text-surface-400 leading-relaxed">
                                            {t("approach")}
                                        </p>
                                    </div>
                                </div>
                            </Card>
                        </ScrollReveal>
                    </div>
                </div>
            </div>
        </section>
    );
}

"use client";

import { useTranslations } from "next-intl";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/animations/ScrollReveal";
import Card from "@/components/ui/Card";
import { services } from "@/data/services";

export default function Services() {
    const t = useTranslations("services");

    return (
        <section id="services" className="section-padding">
            <div className="container-custom">
                <SectionHeading title={t("title")} subtitle={t("subtitle")} />

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <ScrollReveal key={service.id} delay={index * 0.1}>
                                <Card className="h-full text-center group">
                                    <div className="inline-flex p-4 rounded-2xl bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 mb-5 group-hover:scale-110 group-hover:bg-primary-100 dark:group-hover:bg-primary-950/60 transition-all duration-300">
                                        <Icon size={28} />
                                    </div>
                                    <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-100 mb-3">
                                        {t(`items.${service.translationKey}.title`)}
                                    </h3>
                                    <p className="text-sm text-surface-500 dark:text-surface-400 leading-relaxed">
                                        {t(`items.${service.translationKey}.description`)}
                                    </p>
                                </Card>
                            </ScrollReveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

"use client";

import { useTranslations } from "next-intl";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/animations/ScrollReveal";
import Card from "@/components/ui/Card";
import { skillCategories } from "@/data/skills";

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    return (
        <div ref={ref} className="space-y-2">
            <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-surface-700 dark:text-surface-300">
                    {name}
                </span>
                <span className="text-xs font-medium text-surface-400 dark:text-surface-500">
                    {level}%
                </span>
            </div>
            <div className="h-2 bg-surface-100 dark:bg-surface-800 rounded-full overflow-hidden">
                <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-primary-500 to-primary-600"
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${level}%` } : { width: 0 }}
                    transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
                />
            </div>
        </div>
    );
}

export default function Skills() {
    const t = useTranslations("skills");

    return (
        <section id="skills" className="section-padding bg-surface-50/50 dark:bg-surface-900/20">
            <div className="container-custom">
                <SectionHeading title={t("title")} subtitle={t("subtitle")} />

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {skillCategories.map((category, catIndex) => (
                        <ScrollReveal key={category.translationKey} delay={catIndex * 0.1}>
                            <Card className="h-full">
                                <h3 className="text-lg font-semibold gradient-text mb-6">
                                    {t(category.translationKey)}
                                </h3>
                                <div className="space-y-4">
                                    {category.skills.map((skill, skillIndex) => (
                                        <SkillBar
                                            key={skill.name}
                                            name={skill.name}
                                            level={skill.level}
                                            delay={catIndex * 0.1 + skillIndex * 0.08}
                                        />
                                    ))}
                                </div>
                            </Card>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

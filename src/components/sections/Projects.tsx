"use client";

import { useTranslations } from "next-intl";
import { ExternalLink, Github } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/animations/ScrollReveal";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { projects } from "@/data/projects";

export default function Projects() {
    const t = useTranslations("projects");

    return (
        <section id="projects" className="section-padding">
            <div className="container-custom">
                <SectionHeading title={t("title")} subtitle={t("subtitle")} />

                <div className="space-y-8 max-w-5xl mx-auto">
                    {projects.map((project, index) => (
                        <ScrollReveal
                            key={project.id}
                            delay={index * 0.15}
                            direction={index % 2 === 0 ? "left" : "right"}
                        >
                            <Card className="overflow-hidden">
                                <div className="flex flex-col lg:flex-row gap-8 p-2">
                                    {/* Project image placeholder */}
                                    <div className="lg:w-2/5 shrink-0">
                                        <div className="aspect-video lg:aspect-[4/3] rounded-xl bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-950/60 dark:to-surface-800 flex items-center justify-center overflow-hidden">
                                            <div className="text-center p-8">
                                                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary-500/20 dark:bg-primary-400/20 flex items-center justify-center">
                                                    <span className="text-3xl font-bold gradient-text">
                                                        {project.id === "erp"
                                                            ? "📊"
                                                            : project.id === "admin"
                                                                ? "⚙️"
                                                                : "🌍"}
                                                    </span>
                                                </div>
                                                <p className="text-sm font-medium text-primary-700 dark:text-primary-300">
                                                    {t(`items.${project.translationKey}.title`)}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Project info */}
                                    <div className="flex-1 flex flex-col justify-between">
                                        <div>
                                            <h3 className="text-xl md:text-2xl font-bold text-surface-900 dark:text-surface-100 mb-3">
                                                {t(`items.${project.translationKey}.title`)}
                                            </h3>
                                            <p className="text-surface-500 dark:text-surface-400 leading-relaxed mb-4">
                                                {t(`items.${project.translationKey}.description`)}
                                            </p>

                                            {/* Challenges */}
                                            <div className="mb-5">
                                                <h4 className="text-sm font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wider mb-2">
                                                    {t("challenges")}
                                                </h4>
                                                <p className="text-sm text-surface-500 dark:text-surface-400 leading-relaxed">
                                                    {t(`items.${project.translationKey}.challenges`)}
                                                </p>
                                            </div>

                                            {/* Tech Stack */}
                                            <div className="mb-6">
                                                <h4 className="text-sm font-semibold text-surface-600 dark:text-surface-300 mb-3">
                                                    {t("techStack")}
                                                </h4>
                                                <div className="flex flex-wrap gap-2">
                                                    {project.tech.map((tech) => (
                                                        <Badge key={tech}>{tech}</Badge>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Links */}
                                        <div className="flex gap-3">
                                            <a
                                                href={project.liveUrl}
                                                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl bg-primary-600 text-white hover:bg-primary-700 transition-all duration-200 hover:shadow-lg hover:shadow-primary-500/25"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`${t("liveDemo")} - ${t(`items.${project.translationKey}.title`)}`}
                                            >
                                                <ExternalLink size={16} />
                                                {t("liveDemo")}
                                            </a>
                                            <a
                                                href={project.githubUrl}
                                                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl border-2 border-surface-200 dark:border-surface-700 text-surface-600 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-800 transition-all duration-200"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`${t("sourceCode")} - ${t(`items.${project.translationKey}.title`)}`}
                                            >
                                                <Github size={16} />
                                                {t("sourceCode")}
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

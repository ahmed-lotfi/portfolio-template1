"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

const techStack = [
    "Next.js",
    "React",
    "TypeScript",
    "TailwindCSS",
    "Zustand",
    "Redux",
    "next-intl",
    "REST APIs",
];

export default function Hero() {
    const t = useTranslations("hero");

    const scrollTo = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center section-padding !pt-32 md:!pt-40"
        >
            <div className="container-custom">
                <div className="max-w-4xl">
                    {/* Greeting badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-primary-50 text-primary-700 dark:bg-primary-950/40 dark:text-primary-300 border border-primary-200/50 dark:border-primary-700/30 mb-6">
                            <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
                            {t("greeting")}
                        </span>
                    </motion.div>

                    {/* Name */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4"
                    >
                        <span className="gradient-text">{t("name")}</span>
                    </motion.h1>

                    {/* Role */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-xl md:text-2xl font-semibold text-surface-600 dark:text-surface-300 mb-4"
                    >
                        {t("role")}
                    </motion.p>

                    {/* Headline */}
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="text-2xl md:text-3xl lg:text-4xl font-bold text-surface-800 dark:text-surface-100 mb-6 text-balance leading-tight"
                    >
                        {t("headline")}
                    </motion.h2>

                    {/* Description */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="text-lg text-surface-500 dark:text-surface-400 max-w-2xl mb-10 leading-relaxed"
                    >
                        {t("description")}
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="flex flex-wrap gap-4 mb-14"
                    >
                        <Button
                            variant="primary"
                            size="lg"
                            onClick={() => scrollTo("projects")}
                        >
                            {t("cta_projects")}
                            <ArrowRight size={18} />
                        </Button>
                        <Button
                            variant="outline"
                            size="lg"
                            onClick={() => scrollTo("contact")}
                        >
                            <Mail size={18} />
                            {t("cta_contact")}
                        </Button>
                    </motion.div>

                    {/* Tech Stack */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="flex flex-wrap gap-2"
                    >
                        {techStack.map((tech, i) => (
                            <motion.div
                                key={tech}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.3, delay: 0.7 + i * 0.05 }}
                            >
                                <Badge>{tech}</Badge>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

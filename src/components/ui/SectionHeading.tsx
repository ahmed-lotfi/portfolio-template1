"use client";

import ScrollReveal from "@/components/animations/ScrollReveal";

interface SectionHeadingProps {
    title: string;
    subtitle?: string;
}

export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
    return (
        <ScrollReveal className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
                <span className="gradient-text">{title}</span>
            </h2>
            {subtitle && (
                <p className="text-surface-500 dark:text-surface-400 text-lg max-w-2xl mx-auto">
                    {subtitle}
                </p>
            )}
        </ScrollReveal>
    );
}

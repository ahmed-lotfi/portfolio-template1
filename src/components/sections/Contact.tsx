"use client";

import { useState, FormEvent } from "react";
import { useTranslations } from "next-intl";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/animations/ScrollReveal";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { Mail, MapPin, Github, Linkedin, Send } from "lucide-react";

export default function Contact() {
    const t = useTranslations("contact");
    const [formState, setFormState] = useState({
        name: "",
        email: "",
        message: "",
    });
    const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        setStatus("sending");

        // Simulate form submission
        setTimeout(() => {
            setStatus("success");
            setFormState({ name: "", email: "", message: "" });
            setTimeout(() => setStatus("idle"), 3000);
        }, 1000);
    };

    return (
        <section id="contact" className="section-padding bg-surface-50/50 dark:bg-surface-900/20">
            <div className="container-custom">
                <SectionHeading title={t("title")} subtitle={t("subtitle")} />

                <div className="max-w-5xl mx-auto">
                    <ScrollReveal className="text-center mb-12">
                        <p className="text-lg text-surface-500 dark:text-surface-400 max-w-2xl mx-auto">
                            {t("description")}
                        </p>
                    </ScrollReveal>

                    <div className="grid lg:grid-cols-5 gap-8">
                        {/* Contact Info */}
                        <div className="lg:col-span-2 space-y-4">
                            <ScrollReveal delay={0.1}>
                                <Card className="group">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 rounded-xl bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 group-hover:scale-110 transition-transform duration-300">
                                            <Mail size={22} />
                                        </div>
                                        <div>
                                            <p className="text-sm text-surface-400 dark:text-surface-500">
                                                {t("info.email")}
                                            </p>
                                            <a
                                                href="mailto:ahmed@example.com"
                                                className="text-surface-900 dark:text-surface-100 font-medium hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                                            >
                                                ahmed@example.com
                                            </a>
                                        </div>
                                    </div>
                                </Card>
                            </ScrollReveal>

                            <ScrollReveal delay={0.2}>
                                <Card className="group">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 rounded-xl bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 group-hover:scale-110 transition-transform duration-300">
                                            <MapPin size={22} />
                                        </div>
                                        <div>
                                            <p className="text-sm text-surface-400 dark:text-surface-500">
                                                {t("info.location")}
                                            </p>
                                            <p className="text-surface-900 dark:text-surface-100 font-medium">
                                                {t("info.locationValue")}
                                            </p>
                                        </div>
                                    </div>
                                </Card>
                            </ScrollReveal>

                            <ScrollReveal delay={0.3}>
                                <div className="flex gap-3 pt-2">
                                    <a
                                        href="https://github.com"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl glass text-surface-600 dark:text-surface-400 hover:text-primary-600 dark:hover:text-primary-400 hover:-translate-y-1 transition-all duration-300"
                                        aria-label="GitHub"
                                    >
                                        <Github size={20} />
                                        <span className="text-sm font-medium">GitHub</span>
                                    </a>
                                    <a
                                        href="https://linkedin.com"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl glass text-surface-600 dark:text-surface-400 hover:text-primary-600 dark:hover:text-primary-400 hover:-translate-y-1 transition-all duration-300"
                                        aria-label="LinkedIn"
                                    >
                                        <Linkedin size={20} />
                                        <span className="text-sm font-medium">LinkedIn</span>
                                    </a>
                                </div>
                            </ScrollReveal>
                        </div>

                        {/* Contact Form */}
                        <ScrollReveal delay={0.2} className="lg:col-span-3">
                            <Card hover={false} className="!p-8">
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div>
                                        <label
                                            htmlFor="contact-name"
                                            className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2"
                                        >
                                            {t("form.name")}
                                        </label>
                                        <input
                                            id="contact-name"
                                            type="text"
                                            required
                                            value={formState.name}
                                            onChange={(e) =>
                                                setFormState((prev) => ({ ...prev, name: e.target.value }))
                                            }
                                            className="w-full px-4 py-3 rounded-xl bg-surface-50 dark:bg-surface-800/50 border border-surface-200 dark:border-surface-700 text-surface-900 dark:text-surface-100 placeholder-surface-400 dark:placeholder-surface-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all duration-200"
                                            placeholder={t("form.name")}
                                        />
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="contact-email"
                                            className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2"
                                        >
                                            {t("form.email")}
                                        </label>
                                        <input
                                            id="contact-email"
                                            type="email"
                                            required
                                            value={formState.email}
                                            onChange={(e) =>
                                                setFormState((prev) => ({ ...prev, email: e.target.value }))
                                            }
                                            className="w-full px-4 py-3 rounded-xl bg-surface-50 dark:bg-surface-800/50 border border-surface-200 dark:border-surface-700 text-surface-900 dark:text-surface-100 placeholder-surface-400 dark:placeholder-surface-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all duration-200"
                                            placeholder={t("form.email")}
                                        />
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="contact-message"
                                            className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2"
                                        >
                                            {t("form.message")}
                                        </label>
                                        <textarea
                                            id="contact-message"
                                            required
                                            rows={5}
                                            value={formState.message}
                                            onChange={(e) =>
                                                setFormState((prev) => ({
                                                    ...prev,
                                                    message: e.target.value,
                                                }))
                                            }
                                            className="w-full px-4 py-3 rounded-xl bg-surface-50 dark:bg-surface-800/50 border border-surface-200 dark:border-surface-700 text-surface-900 dark:text-surface-100 placeholder-surface-400 dark:placeholder-surface-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all duration-200 resize-none"
                                            placeholder={t("form.message")}
                                        />
                                    </div>

                                    <Button
                                        type="submit"
                                        variant="primary"
                                        size="lg"
                                        className="w-full"
                                        disabled={status === "sending"}
                                    >
                                        {status === "sending" ? (
                                            t("form.sending")
                                        ) : (
                                            <>
                                                <Send size={18} />
                                                {t("form.send")}
                                            </>
                                        )}
                                    </Button>

                                    {status === "success" && (
                                        <p className="text-sm text-primary-600 dark:text-primary-400 text-center font-medium">
                                            ✓ {t("form.success")}
                                        </p>
                                    )}
                                    {status === "error" && (
                                        <p className="text-sm text-red-500 text-center font-medium">
                                            {t("form.error")}
                                        </p>
                                    )}
                                </form>
                            </Card>
                        </ScrollReveal>
                    </div>
                </div>
            </div>
        </section>
    );
}

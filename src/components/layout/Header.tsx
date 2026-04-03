"use client";

import { useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Globe, Menu, X } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";

const navLinks = ["about", "skills", "projects", "experience", "services", "contact"] as const;

export default function Header() {
    const t = useTranslations("nav");
    const tLang = useTranslations("language");
    const locale = useLocale();
    const pathname = usePathname();
    const router = useRouter();
    const { theme, toggleTheme } = useTheme();
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const switchLocale = () => {
        const nextLocale = locale === "en" ? "ar" : "en";
        const newPath = pathname.replace(`/${locale}`, `/${nextLocale}`);
        router.push(newPath);
    };

    const scrollTo = (id: string) => {
        setMobileOpen(false);
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled
                    ? "glass-strong shadow-lg shadow-black/5 dark:shadow-black/20"
                    : "bg-transparent"
                }`}
        >
            <nav className="container-custom flex items-center justify-between h-16 md:h-20 px-4 sm:px-6 lg:px-8">
                {/* Logo */}
                <button
                    onClick={() => scrollTo("hero")}
                    className="text-xl font-bold tracking-tight"
                    aria-label="Scroll to top"
                >
                    <span className="gradient-text">Ahmed</span>
                    <span className="text-surface-400 dark:text-surface-500">.dev</span>
                </button>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-1">
                    {navLinks.map((link) => (
                        <button
                            key={link}
                            onClick={() => scrollTo(link)}
                            className="px-4 py-2 text-sm font-medium text-surface-600 dark:text-surface-400 hover:text-primary-600 dark:hover:text-primary-400 rounded-lg hover:bg-primary-50/50 dark:hover:bg-primary-950/30 transition-all duration-200"
                        >
                            {t(link)}
                        </button>
                    ))}
                </div>

                {/* Controls */}
                <div className="flex items-center gap-2">
                    <button
                        onClick={toggleTheme}
                        className="p-2.5 rounded-xl text-surface-500 hover:text-surface-900 dark:hover:text-surface-100 hover:bg-surface-100 dark:hover:bg-surface-800 transition-all duration-200"
                        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                    >
                        {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                    </button>

                    <button
                        onClick={switchLocale}
                        className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium text-surface-500 hover:text-surface-900 dark:hover:text-surface-100 hover:bg-surface-100 dark:hover:bg-surface-800 transition-all duration-200"
                        aria-label="Switch language"
                    >
                        <Globe size={16} />
                        <span>{locale === "en" ? tLang("ar") : tLang("en")}</span>
                    </button>

                    {/* Mobile menu toggle */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="md:hidden p-2.5 rounded-xl text-surface-500 hover:bg-surface-100 dark:hover:bg-surface-800 transition-all duration-200"
                        aria-label="Toggle navigation menu"
                        aria-expanded={mobileOpen}
                    >
                        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Nav */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="md:hidden glass-strong border-t border-surface-200/50 dark:border-surface-700/30"
                    >
                        <div className="container-custom px-4 py-4 flex flex-col gap-1">
                            {navLinks.map((link) => (
                                <button
                                    key={link}
                                    onClick={() => scrollTo(link)}
                                    className="w-full text-start px-4 py-3 text-sm font-medium text-surface-600 dark:text-surface-400 hover:text-primary-600 dark:hover:text-primary-400 rounded-xl hover:bg-primary-50/50 dark:hover:bg-primary-950/30 transition-all duration-200"
                                >
                                    {t(link)}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}

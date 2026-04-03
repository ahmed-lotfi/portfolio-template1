import { useTranslations } from "next-intl";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
    const t = useTranslations("footer");

    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-t border-surface-200/50 dark:border-surface-800/50">
            <div className="container-custom section-padding !py-10">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex flex-col items-center md:items-start gap-2">
                        <span className="text-lg font-bold tracking-tight">
                            <span className="gradient-text">Ahmed</span>
                            <span className="text-surface-400 dark:text-surface-500">.dev</span>
                        </span>
                        <p className="text-sm text-surface-500 dark:text-surface-400">
                            {t("builtWith")}
                        </p>
                    </div>

                    <div className="flex items-center gap-4">
                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2.5 rounded-xl text-surface-500 hover:text-surface-900 dark:hover:text-surface-100 hover:bg-surface-100 dark:hover:bg-surface-800 transition-all duration-200"
                            aria-label="GitHub"
                        >
                            <Github size={20} />
                        </a>
                        <a
                            href="https://linkedin.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2.5 rounded-xl text-surface-500 hover:text-surface-900 dark:hover:text-surface-100 hover:bg-surface-100 dark:hover:bg-surface-800 transition-all duration-200"
                            aria-label="LinkedIn"
                        >
                            <Linkedin size={20} />
                        </a>
                        <a
                            href="mailto:ahmed@example.com"
                            className="p-2.5 rounded-xl text-surface-500 hover:text-surface-900 dark:hover:text-surface-100 hover:bg-surface-100 dark:hover:bg-surface-800 transition-all duration-200"
                            aria-label="Email"
                        >
                            <Mail size={20} />
                        </a>
                    </div>

                    <p className="text-sm text-surface-400 dark:text-surface-500">
                        © {currentYear} Ahmed Lotfi. {t("rights")}
                    </p>
                </div>
            </div>
        </footer>
    );
}

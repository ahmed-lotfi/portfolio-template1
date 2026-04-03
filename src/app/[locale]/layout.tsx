import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getLocale } from "next-intl/server";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AnimatedBackground from "@/components/animations/AnimatedBackground";

export async function generateMetadata(): Promise<Metadata> {
    const locale = await getLocale();
    const isAr = locale === "ar";

    return {
        title: isAr
            ? "أحمد لطفي | مطور واجهات أمامية"
            : "Ahmed Lotfi | Frontend Developer",
        description: isAr
            ? "مطور واجهات أمامية متخصص في بناء أنظمة ERP قابلة للتوسع وتطبيقات ويب حديثة باستخدام Next.js و React و TypeScript"
            : "Frontend Developer specializing in scalable ERP systems and modern web applications with Next.js, React, and TypeScript.",
        keywords: [
            "Frontend Developer",
            "React",
            "Next.js",
            "TypeScript",
            "ERP",
            "Dashboard",
            "Ahmed Lotfi",
        ],
        authors: [{ name: "Ahmed Lotfi" }],
        openGraph: {
            title: "Ahmed Lotfi | Frontend Developer",
            description:
                "Building scalable ERP systems and modern web applications",
            type: "website",
            locale: locale === "ar" ? "ar_EG" : "en_US",
        },
        twitter: {
            card: "summary_large_image",
            title: "Ahmed Lotfi | Frontend Developer",
            description:
                "Building scalable ERP systems and modern web applications",
        },
        robots: {
            index: true,
            follow: true,
        },
    };
}

export default async function LocaleLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const locale = await getLocale();
    const messages = await getMessages();
    const dir = locale === "ar" ? "rtl" : "ltr";

    return (
        <html lang={locale} dir={dir} suppressHydrationWarning>
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin="anonymous"
                />
            </head>
            <body className="antialiased">
                <NextIntlClientProvider messages={messages}>
                    <ThemeProvider>
                        <AnimatedBackground />
                        <Header />
                        <main>{children}</main>
                        <Footer />
                    </ThemeProvider>
                </NextIntlClientProvider>
            </body>
        </html>
    );
}

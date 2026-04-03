import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Ahmed Lotfi | Frontend Developer",
    description:
        "Frontend Developer specializing in scalable ERP systems and modern web applications with Next.js, React, and TypeScript.",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}

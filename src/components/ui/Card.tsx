import { ReactNode } from "react";

interface CardProps {
    children: ReactNode;
    className?: string;
    hover?: boolean;
}

export default function Card({
    children,
    className = "",
    hover = true,
}: CardProps) {
    return (
        <div
            className={`glass rounded-2xl p-6 ${hover
                    ? "hover:shadow-xl hover:shadow-primary-500/5 dark:hover:shadow-primary-500/10 hover:-translate-y-1 transition-all duration-300"
                    : ""
                } ${className}`}
        >
            {children}
        </div>
    );
}

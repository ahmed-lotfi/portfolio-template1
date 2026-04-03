interface BadgeProps {
    children: string;
    className?: string;
}

export default function Badge({ children, className = "" }: BadgeProps) {
    return (
        <span
            className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-medium bg-primary-50 text-primary-700 dark:bg-primary-950/40 dark:text-primary-300 border border-primary-200/50 dark:border-primary-700/30 transition-colors duration-200 ${className}`}
        >
            {children}
        </span>
    );
}

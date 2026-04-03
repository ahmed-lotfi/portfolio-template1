export interface Project {
    id: string;
    translationKey: string;
    tech: string[];
    liveUrl: string;
    githubUrl: string;
    image: string;
}

export const projects: Project[] = [
    {
        id: "erp",
        translationKey: "erp",
        tech: ["Next.js", "TypeScript", "TailwindCSS", "Zustand", "React Query", "Recharts"],
        liveUrl: "#",
        githubUrl: "#",
        image: "/projects/erp-dashboard.webp",
    },
    {
        id: "admin",
        translationKey: "admin",
        tech: ["React", "TypeScript", "Redux Toolkit", "Material UI", "REST API", "React DnD"],
        liveUrl: "#",
        githubUrl: "#",
        image: "/projects/admin-panel.webp",
    },
    {
        id: "multilang",
        translationKey: "multilang",
        tech: ["Next.js", "next-intl", "TailwindCSS", "TypeScript", "Headless CMS", "SEO"],
        liveUrl: "#",
        githubUrl: "#",
        image: "/projects/multi-lang.webp",
    },
];

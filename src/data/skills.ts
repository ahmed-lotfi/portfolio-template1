export interface SkillCategory {
    translationKey: string;
    skills: Skill[];
}

export interface Skill {
    name: string;
    level: number; // 0-100
}

export const skillCategories: SkillCategory[] = [
    {
        translationKey: "frontend",
        skills: [
            { name: "React", level: 95 },
            { name: "Next.js", level: 92 },
            { name: "TypeScript", level: 90 },
            { name: "JavaScript (ES6+)", level: 95 },
            { name: "HTML5 / CSS3", level: 95 },
        ],
    },
    {
        translationKey: "stateManagement",
        skills: [
            { name: "Zustand", level: 90 },
            { name: "Redux Toolkit", level: 88 },
            { name: "React Query", level: 85 },
            { name: "Context API", level: 92 },
        ],
    },
    {
        translationKey: "styling",
        skills: [
            { name: "TailwindCSS", level: 95 },
            { name: "CSS Modules", level: 88 },
            { name: "Styled Components", level: 80 },
            { name: "Framer Motion", level: 82 },
        ],
    },
    {
        translationKey: "architecture",
        skills: [
            { name: "Clean Architecture", level: 88 },
            { name: "Micro-Frontends", level: 80 },
            { name: "REST API Integration", level: 92 },
            { name: "i18n (RTL/LTR)", level: 90 },
            { name: "Role-Based Access", level: 85 },
        ],
    },
    {
        translationKey: "tools",
        skills: [
            { name: "Git / GitHub", level: 92 },
            { name: "VS Code", level: 95 },
            { name: "Figma", level: 78 },
            { name: "Vercel", level: 85 },
            { name: "ESLint / Prettier", level: 90 },
        ],
    },
];

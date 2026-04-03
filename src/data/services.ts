import { Code, LayoutDashboard, BarChart3, Zap } from "lucide-react";
import { ElementType } from "react";

export interface Service {
    id: string;
    translationKey: string;
    icon: ElementType;
}

export const services: Service[] = [
    { id: "frontend", translationKey: "frontend", icon: Code },
    { id: "erp", translationKey: "erp", icon: LayoutDashboard },
    { id: "dashboard", translationKey: "dashboard", icon: BarChart3 },
    { id: "performance", translationKey: "performance", icon: Zap },
];

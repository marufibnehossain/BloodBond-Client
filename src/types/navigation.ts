import type { LucideIcon } from "lucide-react";
import type { UserRole } from "./user";

export interface NavigationItem {
    label: string;
    href: string;
    requiresAuth?: boolean;
}

export interface DashboardNavigationItem extends NavigationItem {
    icon: LucideIcon;
    roles: readonly UserRole[];
}
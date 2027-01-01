import { LayoutDashboard, ClipboardList, UsersRound, SquarePlus, UserRound } from "lucide-react";
import type { DashboardNavigationItem } from "../types/navigation";

export const DASHBOARD_NAVIGATION: readonly DashboardNavigationItem[] = [
    { label: "Overview", href: "/dashboard", icon: LayoutDashboard, roles: ["donor", "volunteer", "admin"] },
    { label: "My Donation Requests", href: "/dashboard/my-donation-requests", icon: ClipboardList, roles: ["donor"] },
    { label: "All Users", href: "/dashboard/all-users", icon: UsersRound, roles: ["admin"] },
    { label: "All Donation Requests", href: "/dashboard/all-blood-donation-request", icon: ClipboardList, roles: ["admin", "volunteer"] },
    { label: "Create Donation Request", href: "/dashboard/create-donation-request", icon: SquarePlus, roles: ["donor", "admin"] }
];

export const DASHBOARD_ACCOUNT_NAVIGATION: readonly DashboardNavigationItem[] = [
    { label: "My Profile", href: "/dashboard/profile", icon: UserRound, roles: ["donor", "volunteer", "admin"] }
];
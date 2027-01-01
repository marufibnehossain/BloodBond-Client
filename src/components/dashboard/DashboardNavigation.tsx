"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DASHBOARD_NAVIGATION, DASHBOARD_ACCOUNT_NAVIGATION } from "../../constants/dashboard";
import { canAccessRoute } from "../../lib/route-permissions";
import type { AuthUser } from "../../types/auth";
import type { DashboardNavigationItem } from "../../types/navigation";

interface DashboardNavigationProps {
    user: AuthUser;
    onNavigate?: () => void;
}

export default function DashboardNavigation({ user, onNavigate }: DashboardNavigationProps) {
    const pathname = usePathname();

    const isActive = (href: string) => {
        if (href === "/dashboard") return pathname === href;
        if (pathname.startsWith("/dashboard/edit-donation-request/")) {
            if (user.role === "donor") return href === "/dashboard/my-donation-requests";
            if (user.role === "admin") return href === "/dashboard/all-blood-donation-request";
        }
        return pathname === href || pathname.startsWith(`${href}/`);
    };

    const renderNavigation = (items: readonly DashboardNavigationItem[]) => {
        return items.filter(item => item.roles.some(role => role === user.role) && canAccessRoute(item.href, user.role, user.status)).map(({ label, href, icon: Icon }) => (
            <Link key={href} href={href} onClick={onNavigate} aria-current={isActive(href) ? "page" : undefined} className={`flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${isActive(href) ? "bg-accent text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}>
                <Icon className="size-4.5 shrink-0" />
                <span>{label}</span>
            </Link>
        ));
    };

    return (
        <nav aria-label="Dashboard navigation" className="space-y-6">
            <div>
                <p className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">Workspace</p>
                <div className="space-y-1">{renderNavigation(DASHBOARD_NAVIGATION)}</div>
            </div>
            <div>
                <p className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">Account</p>
                <div className="space-y-1">{renderNavigation(DASHBOARD_ACCOUNT_NAVIGATION)}</div>
            </div>
        </nav>
    );
}
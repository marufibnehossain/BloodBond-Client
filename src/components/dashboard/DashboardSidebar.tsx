"use client";

import Link from "next/link";
import { Globe } from "lucide-react";
import Logo from "../shared/Logo";
import LogoutButton from "../auth/LogoutButton";
import DashboardUser from "./DashboardUser";
import DashboardNavigation from "./DashboardNavigation";
import type { AuthUser } from "../../types/auth";

interface DashboardSidebarProps {
    user: AuthUser;
    onNavigate?: () => void;
    showLogo?: boolean;
}

export default function DashboardSidebar({ user, onNavigate, showLogo = true }: DashboardSidebarProps) {
    return (
        <div className="flex h-full min-h-0 flex-col bg-background">
            {showLogo && (
                <div className="flex h-18 shrink-0 items-center border-b px-5">
                    <Logo />
                </div>
            )}
            <div className="min-h-0 flex-1 space-y-6 overflow-y-auto px-3 py-5">
                <DashboardUser user={user} />
                <DashboardNavigation user={user} onNavigate={onNavigate} />
            </div>
            <div className="shrink-0 space-y-1 border-t p-3">
                <Link href="/" onClick={onNavigate} className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                    <Globe className="size-[18px]" />
                    Back to Website
                </Link>
                <LogoutButton variant="ghost" className="h-11 w-full justify-start gap-3 px-3 text-destructive hover:bg-destructive/10 hover:text-destructive" />
            </div>
        </div>
    );
}
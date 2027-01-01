import type { ReactNode } from "react";
import type { AuthUser } from "../../types/auth";
import DashboardSidebar from "./DashboardSidebar";
import MobileDashboardHeader from "./MobileDashboardHeader";

interface DashboardShellProps {
    children: ReactNode;
    user: AuthUser;
}

export default function DashboardShell({ children, user }: DashboardShellProps) {
    return (
        <div className="min-h-dvh bg-muted">
            <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r bg-background lg:block">
                <DashboardSidebar user={user} />
            </aside>
            <div className="min-h-dvh min-w-0 lg:pl-64">
                <MobileDashboardHeader user={user} />
                <main id="dashboard-content" className="min-w-0 p-4 sm:p-6 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
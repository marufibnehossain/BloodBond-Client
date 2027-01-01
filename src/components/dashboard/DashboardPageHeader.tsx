import type { ReactNode } from "react";

interface DashboardPageHeaderProps {
    title: string;
    description?: string;
    action?: ReactNode;
}

export default function DashboardPageHeader({ title, description, action }: DashboardPageHeaderProps) {
    return (
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between lg:mb-8">
            <div className="min-w-0 space-y-1.5">
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
                {description && <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>}
            </div>
            {action && <div className="shrink-0">{action}</div>}
        </div>
    );
}
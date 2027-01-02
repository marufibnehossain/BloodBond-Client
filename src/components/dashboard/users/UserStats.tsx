import { UsersRound, UserRoundCheck, UserRoundX } from "lucide-react";
import type { UserSummary } from "../../../types/admin";

interface UserStatsProps {
    summary: UserSummary;
}

export default function UserStats({ summary }: UserStatsProps) {
    const stats = [
        { label: "Total Users", value: summary.totalUsers, icon: UsersRound, color: "bg-accent text-primary" },
        { label: "Active Users", value: summary.activeUsers, icon: UserRoundCheck, color: "bg-success/10 text-success" },
        { label: "Blocked Users", value: summary.blockedUsers, icon: UserRoundX, color: "bg-destructive/10 text-destructive" }
    ];

    return (
        <div className="grid gap-4 sm:grid-cols-3">
            {stats.map(({ label, value, icon: Icon, color }) => (
                <section key={label} className="flex items-center gap-4 rounded-2xl border bg-card p-5">
                    <div className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${color}`}>
                        <Icon className="size-6" />
                    </div>
                    <div className="min-w-0">
                        <p className="text-sm text-muted-foreground">{label}</p>
                        <p className="mt-1 text-2xl font-bold tabular-nums">{value.toLocaleString()}</p>
                    </div>
                </section>
            ))}
        </div>
    );
}
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import type { AuthUser } from "../../types/auth";

interface DashboardUserProps {
    user: AuthUser;
}

export default function DashboardUser({ user }: DashboardUserProps) {
    const initials = user.name.trim().split(/\s+/).slice(0, 2).map(name => name.charAt(0).toUpperCase()).join("");
    const isActive = user.status === "active";

    return (
        <div className="rounded-xl border bg-muted/50 p-3">
            <div className="flex items-center gap-3">
                <Avatar className="size-10 shrink-0 border">
                    <AvatarImage src={user.image || undefined} alt={user.name} />
                    <AvatarFallback className="bg-accent font-semibold text-primary">{initials || "U"}</AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold" title={user.name}>{user.name}</p>
                    <p className="truncate text-xs text-muted-foreground capitalize">{user.role} account</p>
                </div>
            </div>
            <div className="mt-3 flex items-center gap-2 border-t pt-3">
                <span className={`size-2 rounded-full ${isActive ? "bg-success" : "bg-destructive"}`} />
                <span className={`text-xs font-medium ${isActive ? "text-success" : "text-destructive"}`}>{isActive ? "Active account" : "Blocked account"}</span>
            </div>
        </div>
    );
}
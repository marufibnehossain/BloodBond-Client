"use client";

import { Ellipsis, ShieldCheck, UserRoundCheck, UserRoundX, UserRoundCog } from "lucide-react";
import { Button } from "../../ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "../../ui/dropdown-menu";
import type { AdminUser, UserManagementAction } from "../../../types/admin";

interface UserActionsProps {
    user: AdminUser;
    currentUserId: string;
    disabled?: boolean;
    onAction: (action: UserManagementAction) => void;
}

export default function UserActions({ user, currentUserId, disabled = false, onAction }: UserActionsProps) {
    if (user.id === currentUserId) return <span className="text-xs text-muted-foreground">You</span>;

    return (
        <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="ghost" size="icon" disabled={disabled} aria-label={`Manage ${user.name}`} />}>
                <Ellipsis className="size-5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
                {user.status === "active" ? (
                    <DropdownMenuItem className="text-destructive focus:text-destructive" onClick={() => onAction({ user, type: "status", value: "blocked" })}>
                        <UserRoundX className="size-4" />
                        Block User
                    </DropdownMenuItem>
                ) : (
                    <DropdownMenuItem onClick={() => onAction({ user, type: "status", value: "active" })}>
                        <UserRoundCheck className="size-4" />
                        Unblock User
                    </DropdownMenuItem>
                )}
                {user.role !== "admin" && <DropdownMenuSeparator />}
                {user.role === "donor" && (
                    <DropdownMenuItem onClick={() => onAction({ user, type: "role", value: "volunteer" })}>
                        <UserRoundCog className="size-4" />
                        Make Volunteer
                    </DropdownMenuItem>
                )}
                {user.role !== "admin" && (
                    <DropdownMenuItem onClick={() => onAction({ user, type: "role", value: "admin" })}>
                        <ShieldCheck className="size-4" />
                        Make Admin
                    </DropdownMenuItem>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
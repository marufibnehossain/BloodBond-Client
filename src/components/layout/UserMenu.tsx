"use client";

import Link from "next/link";
import { ChevronDown, LayoutDashboard, UserRound } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu";
import LogoutButton from "../auth/LogoutButton";
import type { AuthUser } from "../../types/auth";

interface UserMenuProps {
    user: AuthUser;
}

export default function UserMenu({ user }: UserMenuProps) {
    const initials = user.name.trim().split(/\s+/).slice(0, 2).map(name => name.charAt(0).toUpperCase()).join("");

    return (
        <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="ghost" className="h-11 gap-2 rounded-full px-1.5" aria-label="Open account menu" />}>
                <Avatar className="size-9 border">
                    <AvatarImage src={user.image || undefined} alt={user.name} />
                    <AvatarFallback className="bg-accent font-medium text-primary">{initials || "U"}</AvatarFallback>
                </Avatar>
                <ChevronDown className="size-4 text-muted-foreground" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64">
                <DropdownMenuLabel>
                    <div className="space-y-1">
                        <p className="truncate text-sm font-semibold">{user.name}</p>
                        <p className="truncate text-xs font-normal text-muted-foreground">{user.email}</p>
                        <p className="text-xs font-medium capitalize text-primary">{user.role}</p>
                    </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem render={<Link href="/dashboard" />}>
                    <LayoutDashboard className="size-4" />
                    Dashboard
                </DropdownMenuItem>
                <DropdownMenuItem render={<Link href="/dashboard/profile" />}>
                    <UserRound className="size-4" />
                    My Profile
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <LogoutButton variant="ghost" className="w-full justify-start text-destructive hover:text-destructive" />
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import Logo from "../shared/Logo";
import { Button } from "../ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "../ui/sheet";
import DashboardSidebar from "./DashboardSidebar";
import type { AuthUser } from "../../types/auth";

interface MobileDashboardHeaderProps {
    user: AuthUser;
}

export default function MobileDashboardHeader({ user }: MobileDashboardHeaderProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between gap-4 border-b bg-background/95 px-4 backdrop-blur sm:px-6 lg:hidden">
            <Logo />
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger render={<Button variant="outline" size="icon" aria-label="Open dashboard navigation" />}>
                    <Menu className="size-5" />
                </SheetTrigger>
                <SheetContent side="left" className="flex w-72 max-w-[85vw] flex-col gap-0 p-0">
                    <SheetHeader className="h-16 shrink-0 justify-center border-b px-5 py-0">
                        <SheetTitle className="text-left">BloodBond Dashboard</SheetTitle>
                        <SheetDescription className="sr-only">Navigate your BloodBond dashboard.</SheetDescription>
                    </SheetHeader>
                    <div className="min-h-0 flex-1">
                        <DashboardSidebar user={user} showLogo={false} onNavigate={() => setIsOpen(false)} />
                    </div>
                </SheetContent>
            </Sheet>
        </header>
    );
}
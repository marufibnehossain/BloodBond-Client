"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Logo from "../shared/Logo";
import { Button } from "../ui/button";
import UserMenu from "./UserMenu";
import useAuth from "../../hooks/useAuth";
import { PUBLIC_NAVIGATION } from "../../constants/navigation";

export default function Navbar() {
    const pathname = usePathname();
    const { user, isPending, isAuthenticated } = useAuth();
    const [openMenuPath, setOpenMenuPath] = useState<string | null>(null);
    const isMenuOpen = openMenuPath === pathname;
    const navigation = PUBLIC_NAVIGATION.filter(item => !item.requiresAuth || isAuthenticated);

    const isActive = (href: string) => href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

    const getLinkClass = (href: string) => `text-sm font-medium transition-colors hover:text-primary ${isActive(href) ? "text-primary" : "text-muted-foreground"}`;

    return (
        <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
            <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                <Logo />
                <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
                    {navigation.map(item => (
                        <Link key={item.href} href={item.href} className={getLinkClass(item.href)} aria-current={isActive(item.href) ? "page" : undefined}>{item.label}</Link>
                    ))}
                </nav>
                <div className="hidden items-center gap-3 lg:flex">
                    {isPending ? (
                        <div className="h-10 w-28 animate-pulse rounded-md bg-secondary" aria-label="Loading account" />
                    ) : isAuthenticated && user ? (
                        <UserMenu user={user} />
                    ) : (
                        <>
                            <Button nativeButton={false} variant="ghost" render={<Link href="/sign-in" />}>Sign In</Button>
                            <Button nativeButton={false} render={<Link href="/sign-up" />}>Join as Donor</Button>
                        </>
                    )}
                </div>
                <div className="flex items-center gap-2 lg:hidden">
                    {!isPending && isAuthenticated && user && <UserMenu user={user} />}
                    <Button variant="ghost" size="icon" aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={isMenuOpen} aria-controls="mobile-navigation" onClick={() => setOpenMenuPath(isMenuOpen ? null : pathname)}>
                        {isMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
                    </Button>
                </div>
            </div>
            {isMenuOpen && (
                <nav id="mobile-navigation" aria-label="Mobile navigation" className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t bg-background px-4 py-4 sm:px-6 lg:hidden">
                    <div className="mx-auto flex max-w-7xl flex-col gap-1">
                        {navigation.map(item => (
                            <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? "page" : undefined} onClick={() => setOpenMenuPath(null)} className={`rounded-md px-3 py-3 ${getLinkClass(item.href)} ${isActive(item.href) ? "bg-accent" : "hover:bg-muted"}`}>{item.label}</Link>
                        ))}
                        {!isPending && !isAuthenticated && (
                            <div className="mt-3 grid gap-2 border-t pt-4">
                                <Button nativeButton={false} variant="outline" render={<Link href="/sign-in" />} onClick={() => setOpenMenuPath(null)}>Sign In</Button>
                                <Button nativeButton={false} render={<Link href="/sign-up" />} onClick={() => setOpenMenuPath(null)}>Join as Donor</Button>
                            </div>
                        )}
                    </div>
                </nav>
            )}
        </header>
    );
}
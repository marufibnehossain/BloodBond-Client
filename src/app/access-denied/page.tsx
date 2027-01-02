import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, LayoutDashboard, ShieldAlert } from "lucide-react";
import { Button } from "../../components/ui/button";
import Logo from "../../components/shared/Logo";

export const metadata: Metadata = {
    title: "Access Denied",
    description: "You do not have permission to access this page."
};

export default function AccessDeniedPage() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-background px-5 py-12">
            <div className="w-full max-w-md space-y-8 text-center">
                <div className="flex justify-center"><Logo /></div>
                <div className="mx-auto flex size-24 items-center justify-center rounded-full bg-primary/10">
                    <ShieldAlert className="size-12 text-primary" strokeWidth={1.5} />
                </div>
                <div className="space-y-3">
                    <p className="text-sm font-semibold tracking-widest text-primary uppercase">403 — Forbidden</p>
                    <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Access denied</h1>
                    <p className="leading-relaxed text-muted-foreground">You do not have permission to access this page. Your account role or current account status may restrict this action.</p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                    <Button nativeButton={false} render={<Link href="/dashboard" />}><LayoutDashboard className="size-4" /> Dashboard</Button>
                    <Button variant="outline" nativeButton={false} render={<Link href="/" />}><ArrowLeft className="size-4" /> Back to home</Button>
                </div>
                <p className="text-xs text-muted-foreground">If you believe this is a mistake, please contact the administrator.</p>
            </div>
        </main>
    );
}
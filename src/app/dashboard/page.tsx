import type { Metadata } from "next";
import Link from "next/link";
import { HeartHandshake, Search, UserRound, ClipboardList, ArrowRight } from "lucide-react";
import { Button } from "../../components/ui/button";
import DashboardPageHeader from "../../components/dashboard/DashboardPageHeader";
import { requireAuth } from "../../lib/require-auth";
import { canAccessRoute } from "../../lib/route-permissions";
import DonationRequestsManager from "../../components/dashboard/donations/DonationRequestsManager";

export const metadata: Metadata = {
    title: "Dashboard"
};

export default async function DashboardPage() {
    const user = await requireAuth("/dashboard");
    const firstName = user.name.trim().split(/\s+/)[0] || "User";
    const requestsPath = user.role === "donor" ? "/dashboard/my-donation-requests" : "/dashboard/all-blood-donation-request";
    const canViewRequests = canAccessRoute(requestsPath, user.role, user.status);

    return (
        <>
            <DashboardPageHeader title="Overview" description="Welcome to your BloodBond workspace." />
            <section className="relative overflow-hidden rounded-2xl border border-primary/10 bg-accent/60 p-6 sm:p-8">
                <HeartHandshake aria-hidden="true" className="pointer-events-none absolute -right-6 -bottom-10 size-48 text-primary/5 sm:size-64" />
                <div className="relative max-w-2xl space-y-4">
                    <p className="text-sm font-semibold text-primary capitalize">{user.role} dashboard</p>
                    <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Welcome, {firstName}!</h2>
                    <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">Thank you for being part of BloodBond. Together, we can build a more connected and supportive blood donation community.</p>
                    <Button nativeButton={false} render={<Link href="/dashboard/profile" />}>
                        View My Profile
                        <ArrowRight className="size-4" />
                    </Button>
                </div>
            </section>
            {user.status === "blocked" && (
                <div role="status" className="mt-6 rounded-xl border border-destructive/20 bg-destructive/5 p-4">
                    <h2 className="text-sm font-semibold text-destructive">Your account is currently blocked</h2>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">Some actions are restricted. Contact the BloodBond administrator if you need assistance.</p>
                </div>
            )}
            <section className="mt-8">
                <h2 className="mb-4 text-lg font-semibold">Quick access</h2>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    <Link href="/dashboard/profile" className="group flex items-center gap-4 rounded-xl border bg-card p-5 transition-colors hover:border-primary/30">
                        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent text-primary"><UserRound className="size-6" /></div>
                        <div className="min-w-0 flex-1">
                            <h3 className="text-sm font-semibold">My Profile</h3>
                            <p className="mt-1 text-xs text-muted-foreground">Manage your account information</p>
                        </div>
                        <ArrowRight className="size-4 shrink-0 text-muted-foreground group-hover:text-primary" />
                    </Link>
                    {canViewRequests && (
                        <Link href={requestsPath} className="group flex items-center gap-4 rounded-xl border bg-card p-5 transition-colors hover:border-primary/30">
                            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent text-primary"><ClipboardList className="size-6" /></div>
                            <div className="min-w-0 flex-1">
                                <h3 className="text-sm font-semibold">Donation Requests</h3>
                                <p className="mt-1 text-xs text-muted-foreground">Access blood donation requests</p>
                            </div>
                            <ArrowRight className="size-4 shrink-0 text-muted-foreground group-hover:text-primary" />
                        </Link>
                    )}
                    <Link href="/search" className="group flex items-center gap-4 rounded-xl border bg-card p-5 transition-colors hover:border-primary/30">
                        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent text-primary"><Search className="size-6" /></div>
                        <div className="min-w-0 flex-1">
                            <h3 className="text-sm font-semibold">Find Donors</h3>
                            <p className="mt-1 text-xs text-muted-foreground">Explore the donor search page</p>
                        </div>
                        <ArrowRight className="size-4 shrink-0 text-muted-foreground group-hover:text-primary" />
                    </Link>
                </div>
                <div className="mt-6">
                    {user.role === "donor" && <DonationRequestsManager user={user} mode="personal" recent />}
                </div>
            </section>
        </>
    );
}
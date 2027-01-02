import type { Metadata } from "next";
import { HeartHandshake } from "lucide-react";
import PublicDonationRequests from "../../../components/donations/PublicDonationRequests";

export const metadata: Metadata = {
    title: "Blood Donation Requests",
    description: "Browse pending blood donation requests across Bangladesh and help someone in need."
};

export default function DonationRequestsPage() {
    return (
        <>
            <section className="border-b bg-accent/50">
                <div className="mx-auto max-w-7xl px-4 py-12 text-center sm:px-6 sm:py-16 lg:py-20">
                    <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-background px-4 py-2 text-sm font-medium text-primary">
                        <HeartHandshake className="size-4" /> Every Donation Matters
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">Blood Donation Requests</h1>
                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">Someone&apos;s life could depend on your generosity. Explore available blood donation requests and make a meaningful difference in your community.</p>
                </div>
            </section>
            <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
                <PublicDonationRequests />
            </section>
        </>
    );
}
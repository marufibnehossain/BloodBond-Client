"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AlertCircle, CalendarDays, Clock, Hospital, LoaderCircle, MapPin, UserRound } from "lucide-react";
import { Button } from "../../ui/button";
import DonationStatusBadge from "./DonationStatusBadge";
import { getDonationRequest } from "../../../lib/api/donation";
import { getDistrictName, getUpazilaName } from "../../../lib/locations";
import { formatDonationDate, formatDonationTime } from "../../../lib/donation-date";
import type { DonationRequest } from "../../../types/donation";

interface DonationRequestDetailsProps {
    id: string;
}

export default function DonationRequestDetails({ id }: DonationRequestDetailsProps) {
    const [request, setRequest] = useState<DonationRequest | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
    const [reloadKey, setReloadKey] = useState(0);

    useEffect(() => {
        let cancelled = false;

        const loadRequest = async () => {
            try {
                const result = await getDonationRequest(id);
                if (!cancelled) setRequest(result);
            } catch (error) {
                if (!cancelled) setError(error instanceof Error ? error.message : "Unable to load donation request.");
            } finally {
                if (!cancelled) setIsLoading(false);
            }
        };

        void loadRequest();
        return () => { cancelled = true; };
    }, [id, reloadKey]);

    if (isLoading) return <div role="status" className="flex min-h-64 items-center justify-center gap-3 text-sm text-muted-foreground"><LoaderCircle className="size-5 animate-spin text-primary" /> Loading donation request...</div>;

    if (error || !request) {
        return (
            <section className="flex min-h-64 flex-col items-center justify-center gap-4 rounded-2xl border bg-card p-6 text-center">
                <AlertCircle className="size-9 text-destructive" />
                <h2 className="font-semibold">Donation request unavailable</h2>
                <p role="alert" className="text-sm text-muted-foreground">{error}</p>
                <Button variant="outline" onClick={() => { setError(""); setIsLoading(true); setReloadKey(previous => previous + 1); }}>Try Again</Button>
            </section>
        );
    }

    const details = [
        { label: "Hospital", value: request.hospitalName, icon: Hospital },
        { label: "Location", value: `${getUpazilaName(request.recipientUpazila)}, ${getDistrictName(request.recipientDistrict)}`, icon: MapPin },
        { label: "Donation Date", value: formatDonationDate(request.donationDate), icon: CalendarDays },
        { label: "Donation Time", value: formatDonationTime(request.donationTime), icon: Clock }
    ];

    return (
        <div className="space-y-6">
            <section className="rounded-2xl border bg-card p-5 sm:p-8">
                <div className="flex flex-wrap items-center gap-4 border-b pb-6">
                    <div className="flex size-20 shrink-0 items-center justify-center rounded-2xl bg-accent text-3xl font-bold text-primary">{request.bloodGroup}</div>
                    <div className="min-w-0 flex-1">
                        <h1 className="wrap-break-word text-2xl font-bold sm:text-3xl">{request.recipientName}</h1>
                        <p className="mt-1 text-sm text-muted-foreground">Blood donation request</p>
                    </div>
                    <DonationStatusBadge status={request.status} />
                </div>
                <div className="grid gap-6 py-6 sm:grid-cols-2">
                    {details.map(({ label, value, icon: Icon }) => (
                        <div key={label} className="flex items-start gap-3">
                            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary"><Icon className="size-5" /></div>
                            <div className="min-w-0">
                                <p className="text-sm text-muted-foreground">{label}</p>
                                <p className="mt-1 wrap-break-word font-medium">{value}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="space-y-5 border-t pt-6">
                    <div>
                        <h2 className="font-semibold">Full Address</h2>
                        <p className="mt-2 whitespace-pre-wrap wrap-break-word text-sm leading-relaxed text-muted-foreground">{request.fullAddress}</p>
                    </div>
                    <div>
                        <h2 className="font-semibold">Request Message</h2>
                        <p className="mt-2 whitespace-pre-wrap wrap-break-word text-sm leading-relaxed text-muted-foreground">{request.requestMessage}</p>
                    </div>
                </div>
            </section>
            <section className="rounded-2xl border bg-card p-5 sm:p-6">
                <h2 className="mb-4 text-lg font-semibold">Requester Information</h2>
                <div className="flex items-center gap-3">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent text-primary"><UserRound className="size-6" /></div>
                    <div className="min-w-0">
                        <p className="font-medium">{request.requesterName}</p>
                        {request.requesterEmail && <p className="wrap-break-word text-sm text-muted-foreground">{request.requesterEmail}</p>}
                    </div>
                </div>
            </section>
            {request.donor && (
                <section className="rounded-2xl border bg-card p-5 sm:p-6">
                    <h2 className="mb-4 text-lg font-semibold">Assigned Donor</h2>
                    <p className="font-medium">{request.donor.name}</p>
                    <p className="wrap-break-word text-sm text-muted-foreground">{request.donor.email}</p>
                </section>
            )}
            <Button variant="outline" render={<Link href="/dashboard" />}>Back to Dashboard</Button>
        </div>
    );
}
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock, Droplets, MapPin } from "lucide-react";
import { Button } from "../ui/button";
import DonationStatusBadge from "../dashboard/donations/DonationStatusBadge";
import { getDistrictName, getUpazilaName } from "../../lib/locations";
import { formatDonationDate, formatDonationTime } from "../../lib/donation-date";
import type { PublicDonationRequest } from "../../types/donation";

interface DonationRequestCardProps {
    request: PublicDonationRequest;
}

export default function DonationRequestCard({ request }: DonationRequestCardProps) {
    return (
        <article className="flex h-full flex-col rounded-2xl border bg-card p-5 transition-shadow hover:shadow-md sm:p-6">
            <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 rounded-xl bg-accent px-4 py-3 text-primary">
                    <Droplets className="size-5" />
                    <span className="text-2xl font-bold">{request.bloodGroup}</span>
                </div>
                <DonationStatusBadge status={request.status} />
            </div>
            <div className="mt-5">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Blood required for</p>
                <h2 className="mt-1 wrap-break-word text-xl font-semibold">{request.recipientName}</h2>
            </div>
            <div className="mt-5 flex-1 space-y-3 border-t py-5 text-sm text-muted-foreground">
                <div className="flex items-center gap-3">
                    <MapPin className="size-4 shrink-0 text-primary" />
                    <span>{getUpazilaName(request.recipientUpazila)}, {getDistrictName(request.recipientDistrict)}</span>
                </div>
                <div className="flex items-center gap-3">
                    <CalendarDays className="size-4 shrink-0 text-primary" />
                    <span>{formatDonationDate(request.donationDate)}</span>
                </div>
                <div className="flex items-center gap-3">
                    <Clock className="size-4 shrink-0 text-primary" />
                    <span>{formatDonationTime(request.donationTime)}</span>
                </div>
            </div>
            <Button nativeButton={false} className="w-full" render={<Link href={`/donation-requests/${request.id}`} />}>
                View Details <ArrowRight className="size-4" />
            </Button>
        </article>
    );
}
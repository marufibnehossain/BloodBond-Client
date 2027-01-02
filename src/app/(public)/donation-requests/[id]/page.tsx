import type { Metadata } from "next";
import { requireAuth } from "../../../../lib/require-auth";
import DonationRequestDetails from "../../../../components/dashboard/donations/DonationRequestDetails";

export const metadata: Metadata = {
    title: "Donation Request Details"
};

interface DonationRequestDetailsPageProps {
    params: Promise<{ id: string }>;
}

export default async function DonationRequestDetailsPage({ params }: DonationRequestDetailsPageProps) {
    const { id } = await params;
    const user = await requireAuth(`/donation-requests/${id}`);
    return (
        <section className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
            <DonationRequestDetails key={id} id={id} user={user} />
        </section>
    );
}
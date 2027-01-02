import type { Metadata } from "next";
import { requireRouteAccess } from "../../../../lib/require-auth";
import DashboardPageHeader from "../../../../components/dashboard/DashboardPageHeader";
import EditDonationRequest from "../../../../components/dashboard/donations/EditDonationRequest";

export const metadata: Metadata = {
    title: "Edit Donation Request"
};

interface EditDonationRequestPageProps {
    params: Promise<{ id: string }>;
}

export default async function EditDonationRequestPage({ params }: EditDonationRequestPageProps) {
    const { id } = await params;
    const user = await requireRouteAccess(`/dashboard/edit-donation-request/${id}`);
    return (
        <>
            <DashboardPageHeader title="Edit Donation Request" description="Update recipient, hospital and donation schedule information." />
            <EditDonationRequest key={id} id={id} user={user} />
        </>
    );
}
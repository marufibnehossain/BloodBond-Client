import ProtectedPagePreview from "../../../../components/shared/ProtectedPagePreview";
import { requireAuth } from "../../../../lib/require-auth";

interface DonationDetailsPageProps {
    params: Promise<{ id: string }>;
}

export default async function DonationDetailsPage({ params }: DonationDetailsPageProps) {
    const { id } = await params;
    const user = await requireAuth(`/donation-requests/${id}`);

    return <ProtectedPagePreview title="Donation request details" user={user} />;
}
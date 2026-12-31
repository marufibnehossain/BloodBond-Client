import ProtectedPagePreview from "../../../../components/shared/ProtectedPagePreview";
import { requireRouteAccess } from "../../../../lib/require-auth";

interface EditDonationRequestPageProps {
    params: Promise<{ id: string }>;
}

export default async function EditDonationRequestPage({ params }: EditDonationRequestPageProps) {
    const { id } = await params;
    const user = await requireRouteAccess(`/dashboard/edit-donation-request/${id}`);

    return <ProtectedPagePreview title="Edit donation request" user={user} />;
}
import ProtectedPagePreview from "../../../components/shared/ProtectedPagePreview";
import { requireRouteAccess } from "../../../lib/require-auth";

export default async function CreateDonationRequestPage() {
    const user = await requireRouteAccess("/dashboard/create-donation-request");

    return <ProtectedPagePreview title="Create donation request" user={user} />;
}
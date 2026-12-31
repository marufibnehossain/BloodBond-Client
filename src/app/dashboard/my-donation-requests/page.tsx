import ProtectedPagePreview from "../../../components/shared/ProtectedPagePreview";
import { requireRouteAccess } from "../../../lib/require-auth";

export default async function MyDonationRequestsPage() {
    const user = await requireRouteAccess("/dashboard/my-donation-requests");

    return <ProtectedPagePreview title="My donation requests" user={user} />;
}
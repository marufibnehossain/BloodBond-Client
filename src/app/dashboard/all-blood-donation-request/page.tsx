import ProtectedPagePreview from "../../../components/shared/ProtectedPagePreview";
import { requireRouteAccess } from "../../../lib/require-auth";

export default async function AllBloodDonationRequestPage() {
    const user = await requireRouteAccess("/dashboard/all-blood-donation-request");

    return <ProtectedPagePreview title="All blood donation requests" user={user} />;
}
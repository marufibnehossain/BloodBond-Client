import ProtectedPagePreview from "../../../components/shared/ProtectedPagePreview";
import { requireRouteAccess } from "../../../lib/require-auth";

export default async function AllUsersPage() {
    const user = await requireRouteAccess("/dashboard/all-users");

    return <ProtectedPagePreview title="All users" user={user} />;
}
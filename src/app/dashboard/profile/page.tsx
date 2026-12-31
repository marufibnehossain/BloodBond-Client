import ProtectedPagePreview from "../../../components/shared/ProtectedPagePreview";
import { requireAuth } from "../../../lib/require-auth";

export default async function ProfilePage() {
    const user = await requireAuth("/dashboard/profile");

    return <ProtectedPagePreview title="My profile" user={user} />;
}
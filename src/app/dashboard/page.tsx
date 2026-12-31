import ProtectedPagePreview from "../../components/shared/ProtectedPagePreview";
import { requireAuth } from "../../lib/require-auth";

export default async function DashboardPage() {
    const user = await requireAuth("/dashboard");

    return <ProtectedPagePreview title="Dashboard overview" user={user} />;
}
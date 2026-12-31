import ProtectedPagePreview from "../../../components/shared/ProtectedPagePreview";
import { requireAuth } from "../../../lib/require-auth";

export default async function FundingPage() {
    const user = await requireAuth("/funding");

    return <ProtectedPagePreview title="Funding" user={user} />;
}
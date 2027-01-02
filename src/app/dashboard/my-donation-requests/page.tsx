import type { Metadata } from "next";
import { requireRouteAccess } from "../../../lib/require-auth";
import DonationRequestsManager from "../../../components/dashboard/donations/DonationRequestsManager";

export const metadata: Metadata = {
    title: "My Donation Requests"
};

export default async function MyDonationRequestsPage() {
    const user = await requireRouteAccess("/dashboard/my-donation-requests");
    return <DonationRequestsManager user={user} mode="personal" />;
}
import type { Metadata } from "next";
import { requireRouteAccess } from "../../../lib/require-auth";
import DonationRequestsManager from "../../../components/dashboard/donations/DonationRequestsManager";

export const metadata: Metadata = {
    title: "All Donation Requests"
};

export default async function AllDonationRequestsPage() {
    const user = await requireRouteAccess("/dashboard/all-blood-donation-request");
    return <DonationRequestsManager user={user} mode="management" />;
}
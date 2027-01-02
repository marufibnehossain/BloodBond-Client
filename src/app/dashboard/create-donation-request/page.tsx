import type { Metadata } from "next";
import { requireRouteAccess } from "../../../lib/require-auth";
import DashboardPageHeader from "../../../components/dashboard/DashboardPageHeader";
import CreateDonationForm from "../../../components/dashboard/donations/CreateDonationForm";

export const metadata: Metadata = {
    title: "Create Donation Request"
};

export default async function CreateDonationRequestPage() {
    const user = await requireRouteAccess("/dashboard/create-donation-request");
    return (
        <>
            <DashboardPageHeader title="Create Donation Request" description="Provide the necessary details to request a blood donation." />
            <CreateDonationForm user={user} />
        </>
    );
}
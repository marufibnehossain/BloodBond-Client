import type { Metadata } from "next";
import { requireAuth } from "../../../lib/require-auth";
import ProfileManager from "../../../components/dashboard/profile/ProfileManager";

export const metadata: Metadata = {
    title: "My Profile"
};

export default async function ProfilePage() {
    await requireAuth("/dashboard/profile");
    return <ProfileManager />;
}
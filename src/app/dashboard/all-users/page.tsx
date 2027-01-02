import type { Metadata } from "next";
import { requireRouteAccess } from "../../../lib/require-auth";
import UsersManager from "../../../components/dashboard/users/UsersManager";

export const metadata: Metadata = {
    title: "All Users"
};

export default async function AllUsersPage() {
    const user = await requireRouteAccess("/dashboard/all-users");
    return <UsersManager currentUserId={user.id} />;
}
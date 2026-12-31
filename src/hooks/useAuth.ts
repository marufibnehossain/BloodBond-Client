"use client";

import { authClient } from "../lib/auth-client";

export default function useAuth() {
    const { data, isPending, error, refetch } = authClient.useSession();
    const user = data?.user ?? null;
    const session = data?.session ?? null;

    return {
        user,
        session,
        isPending,
        error,
        isAuthenticated: !!user && !!session,
        isAdmin: user?.role === "admin",
        isVolunteer: user?.role === "volunteer",
        isDonor: user?.role === "donor",
        isBlocked: user?.status === "blocked",
        refetch
    };
}
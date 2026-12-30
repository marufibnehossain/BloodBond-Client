"use client";

import { authClient } from "../../lib/auth-client";

export default function AuthTest() {
    const { data: session, isPending, error } = authClient.useSession();

    if (isPending) return <p>Checking authentication...</p>;
    if (error) return <p className="text-destructive">Authentication check failed.</p>;

    return <p className="text-success">{session ? "Authenticated" : "Authentication client connected. No active session."}</p>;
}
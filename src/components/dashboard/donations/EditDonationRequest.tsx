"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AlertCircle, LoaderCircle } from "lucide-react";
import { Button } from "../../ui/button";
import DonationRequestForm from "./DonationRequestForm";
import { getDonationRequest } from "../../../lib/api/donation";
import type { DonationRequest } from "../../../types/donation";
import type { AuthUser } from "../../../types/auth";

interface EditDonationRequestProps {
    id: string;
    user: AuthUser;
}

export default function EditDonationRequest({ id, user }: EditDonationRequestProps) {
    const [request, setRequest] = useState<DonationRequest | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
    const [reloadKey, setReloadKey] = useState(0);
    const returnPath = user.role === "admin" ? "/dashboard/all-blood-donation-request" : "/dashboard/my-donation-requests";

    useEffect(() => {
        let cancelled = false;

        const loadRequest = async () => {
            try {
                const result = await getDonationRequest(id);
                if (cancelled) return;
                if (user.role !== "admin" && result.requesterId !== user.id) {
                    setError("You cannot edit another user's donation request.");
                    return;
                }
                if (result.status !== "pending") {
                    setError("Only pending donation requests can be edited.");
                    return;
                }
                setRequest(result);
            } catch (error) {
                if (!cancelled) setError(error instanceof Error ? error.message : "Unable to load donation request.");
            } finally {
                if (!cancelled) setIsLoading(false);
            }
        };

        void loadRequest();
        return () => { cancelled = true; };
    }, [id, user.id, user.role, reloadKey]);

    if (isLoading) return <div role="status" className="flex min-h-64 items-center justify-center gap-3 rounded-2xl border bg-card text-sm text-muted-foreground"><LoaderCircle className="size-5 animate-spin text-primary" /> Loading donation request...</div>;

    if (error || !request) {
        return (
            <section className="flex min-h-64 flex-col items-center justify-center gap-4 rounded-2xl border bg-card p-6 text-center">
                <AlertCircle className="size-9 text-destructive" />
                <h2 className="font-semibold">Unable to edit donation request</h2>
                <p role="alert" className="text-sm text-muted-foreground">{error}</p>
                <div className="flex flex-wrap justify-center gap-3">
                    <Button nativeButton={false} variant="outline" render={<Link href={returnPath} />}>Back to Requests</Button>
                    <Button onClick={() => { setError(""); setRequest(null); setIsLoading(true); setReloadKey(previous => previous + 1); }}>Try Again</Button>
                </div>
            </section>
        );
    }

    return <DonationRequestForm key={request.id} user={user} request={request} />;
}
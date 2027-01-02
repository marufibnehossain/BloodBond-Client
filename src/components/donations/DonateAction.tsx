"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, HeartHandshake } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../ui/button";
import DonationConfirmationDialog from "./DonationConfirmationDialog";
import { confirmDonationRequest } from "../../lib/api/donation";
import { ApiError } from "../../lib/api-error";
import type { AuthUser } from "../../types/auth";
import type { DonationRequest } from "../../types/donation";

interface DonateActionProps {
    user: AuthUser;
    request: DonationRequest;
    onConfirmed: (request: DonationRequest) => void;
    onUnavailable: () => void;
}

export default function DonateAction({ user, request, onConfirmed, onUnavailable }: DonateActionProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [isConfirming, setIsConfirming] = useState(false);
    const [hasConfirmed, setHasConfirmed] = useState(false);

    const confirmDonation = async () => {
        if (isConfirming) return;
        setIsConfirming(true);
        try {
            const updatedRequest = await confirmDonationRequest(request.id);
            setHasConfirmed(true);
            setIsOpen(false);
            onConfirmed(updatedRequest);
            toast.success("Donation confirmed successfully.");
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Unable to confirm donation.");
            if (error instanceof ApiError && [404, 409].includes(error.status)) {
                setIsOpen(false);
                onUnavailable();
            }
        } finally {
            setIsConfirming(false);
        }
    };

    if (hasConfirmed) {
        return (
            <section className="flex items-start gap-3 rounded-2xl border border-success/20 bg-success/5 p-5">
                <CheckCircle2 className="mt-0.5 size-6 shrink-0 text-success" />
                <div>
                    <h2 className="font-semibold text-success">Donation Confirmed</h2>
                    <p className="mt-1 text-sm text-muted-foreground">Thank you for your commitment. Your information has been shared with the requester.</p>
                </div>
            </section>
        );
    }

    if (request.status !== "pending") {
        return (
            <div className="rounded-xl border bg-muted p-4 text-sm text-muted-foreground">This donation request is no longer accepting donors.</div>
        );
    }

    if (user.status !== "active" || request.requesterId === user.id) {
        return (
            <div className="flex items-start gap-3 rounded-xl border bg-muted p-4 text-sm text-muted-foreground">
                <AlertCircle className="size-5 shrink-0" />
                <p>{user.status !== "active" ? "Your account is currently blocked from confirming donations." : "You cannot confirm a donation for your own request."}</p>
            </div>
        );
    }

    return (
        <>
            <section className="flex flex-col gap-4 rounded-2xl border border-primary/20 bg-accent/30 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div>
                    <h2 className="text-lg font-semibold">Ready to make a difference?</h2>
                    <p className="mt-1 text-sm text-muted-foreground">Confirm your willingness to donate blood for this request.</p>
                </div>
                <Button size="lg" onClick={() => setIsOpen(true)}>
                    <HeartHandshake className="size-5" /> Donate Blood
                </Button>
            </section>
            <DonationConfirmationDialog open={isOpen} user={user} request={request} isPending={isConfirming} onClose={() => setIsOpen(false)} onConfirm={confirmDonation} />
        </>
    );
}
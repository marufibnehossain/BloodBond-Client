"use client";

import { HeartHandshake, LoaderCircle } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";
import type { AuthUser } from "../../types/auth";
import type { DonationRequest } from "../../types/donation";

interface DonationConfirmationDialogProps {
    open: boolean;
    user: AuthUser;
    request: DonationRequest;
    isPending: boolean;
    onClose: () => void;
    onConfirm: () => void;
}

export default function DonationConfirmationDialog({ open, user, request, isPending, onClose, onConfirm }: DonationConfirmationDialogProps) {
    return (
        <Dialog open={open} onOpenChange={value => { if (!value && !isPending) onClose(); }}>
            <DialogContent className="sm:max-w-md" showCloseButton={!isPending}>
                <DialogHeader>
                    <DialogTitle>Confirm Blood Donation</DialogTitle>
                    <DialogDescription>Confirm your commitment to donate blood for {request.recipientName}.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-2">
                    <div className="flex items-center gap-3 rounded-xl bg-accent p-4 text-primary">
                        <HeartHandshake className="size-6 shrink-0" />
                        <div>
                            <p className="font-semibold">{request.bloodGroup} Blood Required</p>
                            <p className="text-sm">{request.hospitalName}</p>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="donor-name">Donor Name</Label>
                        <Input id="donor-name" value={user.name} readOnly className="bg-muted" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="donor-email">Donor Email</Label>
                        <Input id="donor-email" type="email" value={user.email} readOnly className="bg-muted" />
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">Your name and email will be shared with the requester and authorized management accounts. Confirm only if you intend to donate. Medical eligibility must be assessed by a qualified healthcare professional.</p>
                </div>
                <DialogFooter>
                    <Button variant="outline" disabled={isPending} onClick={onClose}>Cancel</Button>
                    <Button disabled={isPending} onClick={onConfirm}>
                        {isPending ? <LoaderCircle className="size-4 animate-spin" /> : <HeartHandshake className="size-4" />}
                        {isPending ? "Confirming..." : "Confirm Donation"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
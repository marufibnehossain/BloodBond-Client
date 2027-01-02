"use client";

import { LoaderCircle } from "lucide-react";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";

interface ConfirmationDialogProps {
    open: boolean;
    title: string;
    description: string;
    confirmLabel?: string;
    destructive?: boolean;
    isPending?: boolean;
    onClose: () => void;
    onConfirm: () => void;
}

export default function ConfirmationDialog({ open, title, description, confirmLabel = "Confirm", destructive = false, isPending = false, onClose, onConfirm }: ConfirmationDialogProps) {
    return (
        <Dialog open={open} onOpenChange={value => { if (!value && !isPending) onClose(); }}>
            <DialogContent className="sm:max-w-md" showCloseButton={!isPending}>
                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>
                    <DialogDescription>{description}</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <Button variant="outline" disabled={isPending} onClick={onClose}>Cancel</Button>
                    <Button variant={destructive ? "destructive" : "default"} disabled={isPending} onClick={onConfirm}>
                        {isPending && <LoaderCircle className="size-4 animate-spin" />}
                        {isPending ? "Processing..." : confirmLabel}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
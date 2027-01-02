"use client";

import Link from "next/link";
import { CheckCircle2, Ellipsis, Eye, Pencil, Trash2, XCircle } from "lucide-react";
import { Button } from "../../ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "../../ui/dropdown-menu";
import type { DonationRequest, DonationManagementAction } from "../../../types/donation";
import type { UserRole } from "../../../types/user";

interface DonationActionsProps {
    request: DonationRequest;
    role: UserRole;
    disabled?: boolean;
    onAction: (action: DonationManagementAction) => void;
}

export default function DonationActions({ request, role, disabled = false, onAction }: DonationActionsProps) {
    const canEdit = role !== "volunteer" && request.status === "pending";
    const canDelete = role !== "volunteer" && request.status !== "inprogress";
    const canUpdateStatus = request.status === "inprogress" && !!request.donor;

    return (
        <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="ghost" size="icon" disabled={disabled} aria-label={`Manage request for ${request.recipientName}`} />}>
                <Ellipsis className="size-5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem nativeButton={false} render={<Link href={`/donation-requests/${request.id}`} />}>
                    <Eye className="size-4" /> View Details
                </DropdownMenuItem>
                {canEdit && (
                    <DropdownMenuItem nativeButton={false} render={<Link href={`/dashboard/edit-donation-request/${request.id}`} />}>
                        <Pencil className="size-4" /> Edit Request
                    </DropdownMenuItem>
                )}
                {canUpdateStatus && (
                    <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => onAction({ request, type: "status", value: "done" })}>
                            <CheckCircle2 className="size-4 text-success" /> Mark as Done
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onAction({ request, type: "status", value: "canceled" })}>
                            <XCircle className="size-4 text-destructive" /> Cancel Request
                        </DropdownMenuItem>
                    </>
                )}
                {canDelete && (
                    <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive focus:text-destructive" onClick={() => onAction({ request, type: "delete" })}>
                            <Trash2 className="size-4" /> Delete Request
                        </DropdownMenuItem>
                    </>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
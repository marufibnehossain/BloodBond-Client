"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AlertCircle, LoaderCircle, Plus, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../../ui/button";
import { NativeSelect, NativeSelectOption } from "../../ui/native-select";
import ConfirmationDialog from "../../shared/ConfirmationDialog";
import DashboardPageHeader from "../DashboardPageHeader";
import DashboardPagination from "../DashboardPagination";
import DonationRequestsTable from "./DonationRequestsTable";
import { getDonationRequests, deleteDonationRequest, updateDonationStatus } from "../../../lib/api/donation";
import { DONATION_STATUSES } from "../../../types/donation";
import { DONATION_STATUS_LABELS } from "../../../constants/donation";
import type { DonationRequestsResponse, DonationStatusFilter, DonationManagementMode, DonationManagementAction } from "../../../types/donation";
import type { AuthUser } from "../../../types/auth";
import type { UserRole } from "../../../types/user";

interface DonationRequestsManagerProps {
    user: AuthUser;
    mode: DonationManagementMode;
    recent?: boolean;
}

const PAGE_LIMIT = 10;

export default function DonationRequestsManager({ user, mode, recent = false }: DonationRequestsManagerProps) {
    const [data, setData] = useState<DonationRequestsResponse | null>(null);
    const [status, setStatus] = useState<DonationStatusFilter>("all");
    const [page, setPage] = useState(1);
    const [reloadKey, setReloadKey] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [isUpdating, setIsUpdating] = useState(false);
    const [error, setError] = useState("");
    const [pendingAction, setPendingAction] = useState<DonationManagementAction | null>(null);
    const limit = recent ? 3 : PAGE_LIMIT;
    const canCreate = user.status === "active" && ["donor", "admin"].includes(user.role);

    useEffect(() => {
        let cancelled = false;

        const loadRequests = async () => {
            let redirectingPage = false;
            try {
                const result = await getDonationRequests(mode, page, limit, status);
                if (cancelled) return;
                const lastPage = Math.max(result.pagination.totalPages, 1);
                if (page > lastPage) {
                    redirectingPage = true;
                    setPage(lastPage);
                    return;
                }
                setData(result);
            } catch (error) {
                if (!cancelled) setError(error instanceof Error ? error.message : "Unable to load donation requests.");
            } finally {
                if (!cancelled && !redirectingPage) setIsLoading(false);
            }
        };

        void loadRequests();
        return () => { cancelled = true; };
    }, [mode, page, limit, status, reloadKey]);

    const refreshRequests = () => {
        setError("");
        setIsLoading(true);
        setReloadKey(previous => previous + 1);
    };

    const changeStatus = (value: DonationStatusFilter) => {
        if (value === status) return;
        setError("");
        setIsLoading(true);
        setStatus(value);
        setPage(1);
    };

    const changePage = (value: number) => {
        if (value === page) return;
        setError("");
        setIsLoading(true);
        setPage(value);
    };

    const confirmAction = async () => {
        if (!pendingAction || isUpdating) return;
        setIsUpdating(true);
        try {
            if (pendingAction.type === "delete") {
                await deleteDonationRequest(pendingAction.request.id);
                toast.success("Donation request deleted successfully.");
            } else {
                await updateDonationStatus(pendingAction.request.id, pendingAction.value);
                toast.success(`Donation request marked as ${pendingAction.value}.`);
            }
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Unable to update donation request.");
        } finally {
            setPendingAction(null);
            setIsUpdating(false);
            refreshRequests();
        }
    };

    const actionLabel = pendingAction?.type === "delete" ? "Delete Request" : pendingAction?.value === "done" ? "Mark as Done" : "Cancel Request";
    const actionDescription = pendingAction?.type === "delete"
        ? `Permanently delete the donation request for ${pendingAction.request.recipientName}? This action cannot be undone.`
        : `Are you sure you want to mark the donation request for ${pendingAction?.request.recipientName} as ${pendingAction?.value}? This status change cannot be reversed.`;

    if (recent && !isLoading && !error && !data?.requests.length) return null;

    return (
        <>
            {!recent && (
                <DashboardPageHeader title={mode === "personal" ? "My Donation Requests" : "All Donation Requests"} description={mode === "personal" ? "View and manage your blood donation requests." : "Manage blood donation requests across BloodBond."} action={canCreate ? (
                    <Button nativeButton={false} render={<Link href="/dashboard/create-donation-request" />}><Plus className="size-4" /> Create Request</Button>
                ) : undefined} />
            )}
            <section className="min-w-0 rounded-2xl border bg-card">
                <div className="flex flex-col gap-4 border-b p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                    <div>
                        <h2 className="text-lg font-semibold">{recent ? "Recent Donation Requests" : "Donation Requests"}</h2>
                        <p className="mt-1 text-sm text-muted-foreground">{recent ? "Your three most recent requests." : "Review request information and donation progress."}</p>
                    </div>
                    {!recent && (
                        <div className="flex flex-wrap items-center gap-2">
                            <NativeSelect aria-label="Filter donation requests" value={status} disabled={isUpdating} onChange={event => changeStatus(event.target.value as DonationStatusFilter)}>
                                <NativeSelectOption value="all">All Statuses</NativeSelectOption>
                                {DONATION_STATUSES.map(value => <NativeSelectOption key={value} value={value}>{DONATION_STATUS_LABELS[value]}</NativeSelectOption>)}
                            </NativeSelect>
                            <Button variant="outline" size="icon" disabled={isLoading || isUpdating} onClick={refreshRequests} aria-label="Refresh donation requests">
                                <RefreshCw className={`size-4 ${isLoading ? "animate-spin" : ""}`} />
                            </Button>
                        </div>
                    )}
                </div>
                {isLoading ? (
                    <div role="status" className="flex min-h-48 items-center justify-center gap-3 text-sm text-muted-foreground">
                        <LoaderCircle className="size-5 animate-spin text-primary" /> Loading donation requests...
                    </div>
                ) : error ? (
                    <div className="flex min-h-48 flex-col items-center justify-center gap-3 p-6 text-center">
                        <AlertCircle className="size-8 text-destructive" />
                        <p role="alert" className="text-sm text-muted-foreground">{error}</p>
                        <Button variant="outline" onClick={refreshRequests}>Try Again</Button>
                    </div>
                ) : data && (
                    <>
                        <DonationRequestsTable requests={data.requests} role={user.role as UserRole} disabled={isUpdating} onAction={setPendingAction} />
                        {recent ? (
                            <div className="flex justify-end border-t p-4">
                                <Button nativeButton={false} variant="outline" render={<Link href="/dashboard/my-donation-requests" />}>View All My Requests</Button>
                            </div>
                        ) : <DashboardPagination pagination={data.pagination} disabled={isUpdating} onPageChange={changePage} />}
                    </>
                )}
            </section>
            <ConfirmationDialog open={!!pendingAction} title={actionLabel} description={actionDescription} confirmLabel={actionLabel} destructive={pendingAction?.type === "delete" || (pendingAction?.type === "status" && pendingAction.value === "canceled")} isPending={isUpdating} onClose={() => setPendingAction(null)} onConfirm={confirmAction} />
        </>
    );
}
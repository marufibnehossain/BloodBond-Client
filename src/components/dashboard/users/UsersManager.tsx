"use client";

import { useEffect, useState } from "react";
import { AlertCircle, LoaderCircle, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../../ui/button";
import { NativeSelect, NativeSelectOption } from "../../ui/native-select";
import ConfirmationDialog from "../../shared/ConfirmationDialog";
import DashboardPageHeader from "../DashboardPageHeader";
import DashboardPagination from "../DashboardPagination";
import UserStats from "./UserStats";
import UsersTable from "./UsersTable";
import { getAdminUsers, updateUserStatus, updateUserRole } from "../../../lib/api/admin";
import type { AdminUsersResponse, UserStatusFilter, UserManagementAction } from "../../../types/admin";

interface UsersManagerProps {
    currentUserId: string;
}

const PAGE_LIMIT = 10;

export default function UsersManager({ currentUserId }: UsersManagerProps) {
    const [data, setData] = useState<AdminUsersResponse | null>(null);
    const [status, setStatus] = useState<UserStatusFilter>("all");
    const [page, setPage] = useState(1);
    const [reloadKey, setReloadKey] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [isUpdating, setIsUpdating] = useState(false);
    const [error, setError] = useState("");
    const [pendingAction, setPendingAction] = useState<UserManagementAction | null>(null);

    useEffect(() => {
        let cancelled = false;

        const loadUsers = async () => {
            try {
                const result = await getAdminUsers(page, PAGE_LIMIT, status);
                if (cancelled) return;
                const lastPage = Math.max(result.pagination.totalPages, 1);
                if (page > lastPage) {
                    setPage(lastPage);
                    return;
                }
                setData(result);
            } catch (error) {
                if (!cancelled) setError(error instanceof Error ? error.message : "Unable to load users.");
            } finally {
                if (!cancelled) setIsLoading(false);
            }
        };

        void loadUsers();
        return () => { cancelled = true; };
    }, [page, status, reloadKey]);

    const refreshUsers = () => {
        setError("");
        setIsLoading(true);
        setReloadKey(previous => previous + 1);
    };

    const changeStatus = (value: UserStatusFilter) => {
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
            if (pendingAction.type === "status") {
                await updateUserStatus(pendingAction.user.id, pendingAction.value);
                toast.success(`User ${pendingAction.value === "active" ? "unblocked" : "blocked"} successfully.`);
            } else {
                await updateUserRole(pendingAction.user.id, pendingAction.value);
                toast.success(`User promoted to ${pendingAction.value} successfully.`);
            }

            setPendingAction(null);
            refreshUsers();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Unable to update user.");
            setPendingAction(null);
            refreshUsers();
        } finally {
            setIsUpdating(false);
        }
    };

    const actionLabel = pendingAction?.type === "role"
        ? `Make ${pendingAction.value === "admin" ? "Admin" : "Volunteer"}`
        : pendingAction?.value === "blocked" ? "Block User" : "Unblock User";

    const actionDescription = pendingAction?.type === "role"
        ? `Are you sure you want to promote ${pendingAction.user.name} to ${pendingAction.value}? This will grant additional account permissions.`
        : pendingAction?.value === "blocked"
            ? `Are you sure you want to block ${pendingAction.user.name}? Restricted account actions will become unavailable.`
            : `Are you sure you want to unblock ${pendingAction?.user.name}? Their role-based permissions will be restored.`;

    return (
        <>
            <DashboardPageHeader title="All Users" description="Manage registered users, account access and permissions." action={
                <Button variant="outline" disabled={isLoading || isUpdating} onClick={refreshUsers}>
                    <RefreshCw className={`size-4 ${isLoading ? "animate-spin" : ""}`} />
                    Refresh
                </Button>
            } />
            <div className="space-y-6">
                {data && <UserStats summary={data.summary} />}
                <section className="min-w-0 rounded-2xl border bg-card">
                    <div className="flex flex-col gap-4 border-b p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                        <div>
                            <h2 className="text-lg font-semibold">Registered Users</h2>
                            <p className="mt-1 text-sm text-muted-foreground">View and manage BloodBond accounts.</p>
                        </div>
                        <NativeSelect aria-label="Filter users by status" value={status} disabled={isUpdating} onChange={event => changeStatus(event.target.value as UserStatusFilter)}>
                            <NativeSelectOption value="all">All Statuses</NativeSelectOption>
                            <NativeSelectOption value="active">Active</NativeSelectOption>
                            <NativeSelectOption value="blocked">Blocked</NativeSelectOption>
                        </NativeSelect>
                    </div>
                    {isLoading ? (
                        <div role="status" className="flex min-h-64 items-center justify-center gap-3 text-sm text-muted-foreground">
                            <LoaderCircle className="size-5 animate-spin text-primary" />
                            Loading users...
                        </div>
                    ) : error ? (
                        <div className="flex min-h-64 flex-col items-center justify-center gap-3 p-6 text-center">
                            <AlertCircle className="size-9 text-destructive" />
                            <h3 className="font-semibold">Unable to load users</h3>
                            <p role="alert" className="text-sm text-muted-foreground">{error}</p>
                            <Button variant="outline" onClick={refreshUsers}>Try Again</Button>
                        </div>
                    ) : data && (
                        <>
                            <UsersTable users={data.users} currentUserId={currentUserId} disabled={isUpdating} onAction={setPendingAction} />
                            <DashboardPagination pagination={data.pagination} disabled={isUpdating} onPageChange={changePage} />
                        </>
                    )}
                </section>
            </div>
            <ConfirmationDialog open={!!pendingAction} title={actionLabel} description={actionDescription} confirmLabel={actionLabel} destructive={pendingAction?.type === "status" && pendingAction.value === "blocked"} isPending={isUpdating} onClose={() => setPendingAction(null)} onConfirm={confirmAction} />
        </>
    );
}
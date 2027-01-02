"use client";

import { useEffect, useState } from "react";
import { AlertCircle, Droplets, LoaderCircle, RefreshCw } from "lucide-react";
import { Button } from "../ui/button";
import DashboardPagination from "../dashboard/DashboardPagination";
import DonationRequestCard from "./DonationRequestCard";
import { getPublicDonationRequests } from "../../lib/api/donation";
import type { PublicDonationRequestsResponse } from "../../types/donation";

const PAGE_LIMIT = 9;

export default function PublicDonationRequests() {
    const [data, setData] = useState<PublicDonationRequestsResponse | null>(null);
    const [page, setPage] = useState(1);
    const [reloadKey, setReloadKey] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;
        const loadRequests = async () => {
            let redirectingPage = false;
            try {
                const result = await getPublicDonationRequests(page, PAGE_LIMIT);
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
    }, [page, reloadKey]);

    const refreshRequests = () => {
        setError("");
        setIsLoading(true);
        setReloadKey(previous => previous + 1);
    };

    const changePage = (value: number) => {
        if (value === page) return;
        setError("");
        setIsLoading(true);
        setPage(value);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between gap-3">
                <div>
                    <h2 className="text-xl font-semibold">Available Requests</h2>
                    <p className="mt-1 text-sm text-muted-foreground">{data ? `${data.pagination.totalItems} pending donation requests` : "Find someone who needs your help."}</p>
                </div>
                <Button variant="outline" size="icon" disabled={isLoading} onClick={refreshRequests} aria-label="Refresh donation requests">
                    <RefreshCw className={`size-4 ${isLoading ? "animate-spin" : ""}`} />
                </Button>
            </div>
            {isLoading ? (
                <div role="status" className="flex min-h-64 items-center justify-center gap-3 text-sm text-muted-foreground">
                    <LoaderCircle className="size-5 animate-spin text-primary" /> Loading donation requests...
                </div>
            ) : error ? (
                <div className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-2xl border bg-card p-6 text-center">
                    <AlertCircle className="size-9 text-destructive" />
                    <h3 className="font-semibold">Unable to load requests</h3>
                    <p role="alert" className="text-sm text-muted-foreground">{error}</p>
                    <Button variant="outline" onClick={refreshRequests}>Try Again</Button>
                </div>
            ) : data && (
                data.requests.length ? (
                    <>
                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {data.requests.map(request => <DonationRequestCard key={request.id} request={request} />)}
                        </div>
                        <div className="rounded-xl border bg-card">
                            <DashboardPagination pagination={data.pagination} onPageChange={changePage} />
                        </div>
                    </>
                ) : (
                    <div className="flex min-h-72 flex-col items-center justify-center gap-3 rounded-2xl border bg-card p-6 text-center">
                        <div className="flex size-16 items-center justify-center rounded-full bg-accent text-primary">
                            <Droplets className="size-8" />
                        </div>
                        <h3 className="text-lg font-semibold">No pending donation requests</h3>
                        <p className="max-w-md text-sm text-muted-foreground">There are currently no available donation requests. Please check back later to help someone in need.</p>
                        <Button variant="outline" onClick={refreshRequests}>Refresh Requests</Button>
                    </div>
                )
            )}
        </div>
    );
}
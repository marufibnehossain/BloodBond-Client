"use client";

import { apiRequest } from "./client";
import type { DonationRequestInput, CreateDonationResponse, DonationRequest, DonationRequestsResponse, DonationStatusFilter, DonationManagementMode, FinalDonationStatus } from "../../types/donation";

export const createDonationRequest = (input: DonationRequestInput) => apiRequest<CreateDonationResponse>("/donation-requests", {
    method: "POST",
    body: JSON.stringify(input)
}, true);

export const getDonationRequests = (mode: DonationManagementMode, page = 1, limit = 10, status: DonationStatusFilter = "all") => {
    const endpoint = mode === "personal" ? "/donation-requests/my-requests" : "/admin/donation-requests";
    const params = new URLSearchParams({ page: String(page), limit: String(limit), status });
    return apiRequest<DonationRequestsResponse>(`${endpoint}?${params.toString()}`, { method: "GET" }, true);
};

export const getDonationRequest = (id: string) => apiRequest<DonationRequest>(`/donation-requests/${encodeURIComponent(id)}`, { method: "GET" }, true);

export const updateDonationRequest = (id: string, input: DonationRequestInput) => apiRequest<DonationRequest>(`/donation-requests/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(input)
}, true);

export const deleteDonationRequest = (id: string) => apiRequest<{ id: string }>(`/donation-requests/${encodeURIComponent(id)}`, {
    method: "DELETE"
}, true);

export const updateDonationStatus = (id: string, status: FinalDonationStatus) => apiRequest<DonationRequest>(`/donation-requests/${encodeURIComponent(id)}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status })
}, true);
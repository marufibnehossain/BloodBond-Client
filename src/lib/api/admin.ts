"use client";

import { apiRequest } from "./client";
import type { UserStatus } from "../../types/user";
import type { AdminUser, AdminUsersResponse, UserStatusFilter, PromotableRole } from "../../types/admin";

export const getAdminUsers = (page: number, limit: number, status: UserStatusFilter) => {
    const params = new URLSearchParams({ page: String(page), limit: String(limit), status });
    return apiRequest<AdminUsersResponse>(`/admin/users?${params.toString()}`, { method: "GET" }, true);
};

export const updateUserStatus = (id: string, status: UserStatus) => apiRequest<AdminUser>(`/admin/users/${encodeURIComponent(id)}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status })
}, true);

export const updateUserRole = (id: string, role: PromotableRole) => apiRequest<AdminUser>(`/admin/users/${encodeURIComponent(id)}/role`, {
    method: "PATCH",
    body: JSON.stringify({ role })
}, true);
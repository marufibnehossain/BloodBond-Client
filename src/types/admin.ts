import type { BloodGroup, UserRole, UserStatus } from "./user";

export interface AdminUser {
    id: string;
    name: string;
    email: string;
    image: string | null;
    bloodGroup: BloodGroup;
    role: UserRole;
    status: UserStatus;
    createdAt: string;
}

export interface Pagination {
    page: number;
    limit: number;
    totalItems: number;
    totalPages: number;
}

export interface UserSummary {
    totalUsers: number;
    activeUsers: number;
    blockedUsers: number;
}

export interface AdminUsersResponse {
    users: AdminUser[];
    pagination: Pagination;
    summary: UserSummary;
}

export type UserStatusFilter = "all" | UserStatus;
export type PromotableRole = "volunteer" | "admin";

export type UserManagementAction =
    | { user: AdminUser; type: "status"; value: UserStatus }
    | { user: AdminUser; type: "role"; value: PromotableRole };
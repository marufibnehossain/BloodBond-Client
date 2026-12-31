import type { RoutePermission } from "../types/route";

export const AUTH_ROUTES = ["/sign-in", "/sign-up"];

export const PRIVATE_ROUTES = ["/dashboard", "/funding"];

export const ROLE_PROTECTED_ROUTES: RoutePermission[] = [
    {
        path: "/dashboard/my-donation-requests",
        roles: ["donor"],
        requiresActiveUser: false
    },
    {
        path: "/dashboard/create-donation-request",
        roles: ["donor", "admin"],
        requiresActiveUser: true
    },
    {
        path: "/dashboard/edit-donation-request",
        roles: ["donor", "admin"],
        requiresActiveUser: false
    },
    {
        path: "/dashboard/all-users",
        roles: ["admin"],
        requiresActiveUser: true
    },
    {
        path: "/dashboard/all-blood-donation-request",
        roles: ["admin", "volunteer"],
        requiresActiveUser: true
    }
];
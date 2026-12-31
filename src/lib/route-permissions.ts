import { AUTH_ROUTES, PRIVATE_ROUTES, ROLE_PROTECTED_ROUTES } from "../constants/routes";
import { USER_ROLES, USER_STATUSES } from "../types/user";

export const matchesRoute = (pathname: string, route: string) => {
    return pathname === route || pathname.startsWith(`${route}/`);
};

export const isAuthRoute = (pathname: string) => {
    return AUTH_ROUTES.includes(pathname);
};

export const isPrivateRoute = (pathname: string) => {
    return PRIVATE_ROUTES.some(route => matchesRoute(pathname, route)) || pathname.startsWith("/donation-requests/");
};

export const hasValidAccountPermissions = (role: string, status: string) => {
    return USER_ROLES.some(value => value === role) && USER_STATUSES.some(value => value === status);
};

export const canAccessRoute = (pathname: string, role: string, status: string) => {
    if (!hasValidAccountPermissions(role, status)) return false;

    const permission = ROLE_PROTECTED_ROUTES.find(route => matchesRoute(pathname, route.path));
    if (!permission) return true;
    if (!permission.roles.some(value => value === role)) return false;
    if (permission.requiresActiveUser && status !== "active") return false;
    if (matchesRoute(pathname, "/dashboard/edit-donation-request") && role === "admin" && status !== "active") return false;

    return true;
};
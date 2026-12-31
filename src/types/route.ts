import type { UserRole } from "./user";

export interface RoutePermission {
    path: string;
    roles: readonly UserRole[];
    requiresActiveUser: boolean;
}
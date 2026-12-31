import "server-only";
import { redirect } from "next/navigation";
import { getServerSession } from "./session";
import { canAccessRoute, hasValidAccountPermissions } from "./route-permissions";
import { getSafeRedirect } from "./redirect";
import type { UserRole } from "../types/user";

export const requireAuth = async (pathname = "/dashboard") => {
    const session = await getServerSession();

    if (!session?.user) {
        redirect(`/sign-in?redirect=${encodeURIComponent(getSafeRedirect(pathname))}`);
    }
    if (!hasValidAccountPermissions(session.user.role, session.user.status)) {
        redirect("/access-denied");
    }

    return session.user;
};

export const requireRole = async (roles: readonly UserRole[], pathname = "/dashboard") => {
    const user = await requireAuth(pathname);

    if (!roles.some(role => role === user.role)) redirect("/access-denied");

    return user;
};

export const requireActiveUser = async (pathname = "/dashboard") => {
    const user = await requireAuth(pathname);

    if (user.status !== "active") redirect("/access-denied");

    return user;
};

export const requireRouteAccess = async (pathname: string) => {
    const user = await requireAuth(pathname);

    if (!canAccessRoute(pathname, user.role, user.status)) redirect("/access-denied");

    return user;
};
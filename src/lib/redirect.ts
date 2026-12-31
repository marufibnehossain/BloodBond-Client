import { matchesRoute } from "./route-permissions";
import { AUTH_ROUTES } from "../constants/routes";

export const getSafeRedirect = (value: string | null | undefined, fallback = "/dashboard") => {
    if (!value || !value.startsWith("/") || value.startsWith("//") || value.includes("\\") || /[\u0000-\u001F\u007F]/.test(value)) return fallback;

    try {
        const baseUrl = "https://bloodbond.invalid";
        const url = new URL(value, baseUrl);
        const pathname = url.pathname;

        if (url.origin !== baseUrl || pathname.startsWith("//") || matchesRoute(pathname, "/api") || AUTH_ROUTES.some(route => matchesRoute(pathname, route))) return fallback;

        return `${pathname}${url.search}${url.hash}`;
    } catch {
        return fallback;
    }
};
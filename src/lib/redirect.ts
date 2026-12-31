import { isAuthRoute } from "./route-permissions";

export const getSafeRedirect = (value: string | null | undefined, fallback = "/dashboard") => {
    if (!value || !value.startsWith("/") || value.startsWith("//") || value.includes("\\") || /[\u0000-\u001F\u007F]/.test(value)) return fallback;

    try {
        const baseUrl = "https://bloodbond.invalid";
        const url = new URL(value, baseUrl);

        if (url.origin !== baseUrl || isAuthRoute(url.pathname) || url.pathname.startsWith("/api/")) return fallback;

        return `${url.pathname}${url.search}${url.hash}`;
    } catch {
        return fallback;
    }
};
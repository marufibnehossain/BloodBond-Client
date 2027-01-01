import type { NavigationItem } from "../types/navigation";

export const PUBLIC_NAVIGATION: readonly NavigationItem[] = [
    { label: "Home", href: "/" },
    { label: "Find Donors", href: "/search" },
    { label: "Donation Requests", href: "/donation-requests" },
    { label: "Funding", href: "/funding", requiresAuth: true }
];
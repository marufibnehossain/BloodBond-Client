import type { DonationStatus } from "../types/donation";

export const DONATION_STATUS_LABELS: Record<DonationStatus, string> = {
    pending: "Pending",
    inprogress: "In Progress",
    done: "Done",
    canceled: "Canceled"
};

export const DONATION_STATUS_STYLES: Record<DonationStatus, string> = {
    pending: "border-warning/20 bg-warning/10 text-warning",
    inprogress: "border-info/20 bg-info/10 text-info",
    done: "border-success/20 bg-success/10 text-success",
    canceled: "border-destructive/20 bg-destructive/10 text-destructive"
};
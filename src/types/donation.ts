import type { BloodGroup } from "./user";

export const DONATION_STATUSES = ["pending", "inprogress", "done", "canceled"] as const;

export type DonationStatus = typeof DONATION_STATUSES[number];

export interface DonationRequestInput {
    recipientName: string;
    recipientDistrict: string;
    recipientUpazila: string;
    hospitalName: string;
    fullAddress: string;
    bloodGroup: BloodGroup;
    donationDate: string;
    donationTime: string;
    requestMessage: string;
}

export type DonationRequestFormData = Omit<DonationRequestInput, "bloodGroup"> & {
    bloodGroup: BloodGroup | "";
};

export type DonationRequestFormErrors = Partial<Record<keyof DonationRequestFormData, string>>;

export interface DonationDonor {
    id: string;
    name: string;
    email: string;
    confirmedAt: string;
}

export interface DonationRequest extends DonationRequestInput {
    id: string;
    requesterId: string;
    requesterName: string;
    requesterEmail: string;
    status: DonationStatus;
    donor: DonationDonor | null;
    createdAt: string;
    updatedAt: string;
}

export interface CreateDonationResponse {
    id: string;
    status: DonationStatus;
}
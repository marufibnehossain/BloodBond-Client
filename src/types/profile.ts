import type { BloodGroup, UserRole, UserStatus } from "./user";

export interface UserProfile {
    id: string;
    name: string;
    email: string;
    image: string;
    bloodGroup: BloodGroup;
    district: string;
    upazila: string;
    role: UserRole;
    status: UserStatus;
    createdAt: string;
    updatedAt: string;
}

export interface ProfileInput {
    name: string;
    image: string;
    bloodGroup: BloodGroup;
    district: string;
    upazila: string;
}

export type ProfileFormErrors = Partial<Record<keyof ProfileInput, string>>;
export const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;
export const USER_ROLES = ["donor", "volunteer", "admin"] as const;
export const USER_STATUSES = ["active", "blocked"] as const;

export type BloodGroup = typeof BLOOD_GROUPS[number];
export type UserRole = typeof USER_ROLES[number];
export type UserStatus = typeof USER_STATUSES[number];

export interface User {
    id: string;
    name: string;
    email: string;
    emailVerified: boolean;
    image: string | null;
    bloodGroup: BloodGroup;
    district: string;
    upazila: string;
    role: UserRole;
    status: UserStatus;
    createdAt: string;
    updatedAt: string;
}
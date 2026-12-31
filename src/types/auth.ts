import type { auth } from "../lib/auth";
import type { BloodGroup } from "./user";

export type AuthSession = typeof auth.$Infer.Session;
export type AuthUser = AuthSession["user"];

export interface RegisterInput {
    name: string;
    email: string;
    image: string;
    bloodGroup: BloodGroup;
    district: string;
    upazila: string;
    password: string;
    confirmPassword: string;
}

export interface RegisterFormData {
    name: string;
    email: string;
    avatar: File | null;
    bloodGroup: BloodGroup | "";
    district: string;
    upazila: string;
    password: string;
    confirmPassword: string;
}

export type RegisterFormErrors = Partial<Record<keyof RegisterFormData, string>>;

export interface LoginInput {
    email: string;
    password: string;
}

export type LoginFormErrors = Partial<Record<keyof LoginInput, string>>;
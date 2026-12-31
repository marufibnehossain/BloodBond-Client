import { BLOOD_GROUPS } from "../types/user";
import type { RegisterFormData, RegisterFormErrors, LoginInput, LoginFormErrors } from "../types/auth";
import { isValidLocation } from "./locations";
import { validateUploadImage } from "./image";

export const validateRegistration = (data: RegisterFormData): RegisterFormErrors => {
    const errors: RegisterFormErrors = {};
    const name = data.name.trim();
    const email = data.email.trim();

    if (name.length < 2 || name.length > 80) errors.name = "Name must contain between 2 and 80 characters.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) errors.email = "Please enter a valid email address.";
    if (!data.avatar) {
        errors.avatar = "Please upload a profile photo.";
    } else {
        const imageError = validateUploadImage(data.avatar);
        if (imageError) errors.avatar = imageError;
    }
    if (!data.bloodGroup || !BLOOD_GROUPS.includes(data.bloodGroup)) errors.bloodGroup = "Please select your blood group.";
    if (!data.district) errors.district = "Please select your district.";
    if (!data.upazila) {
        errors.upazila = "Please select your upazila.";
    } else if (!isValidLocation(data.district, data.upazila)) {
        errors.upazila = "Please select a valid upazila.";
    }
    if (data.password.length < 8 || data.password.length > 128) errors.password = "Password must contain between 8 and 128 characters.";
    if (!data.confirmPassword) {
        errors.confirmPassword = "Please confirm your password.";
    } else if (data.password !== data.confirmPassword) {
        errors.confirmPassword = "Passwords do not match.";
    }
    return errors;
};

export const validateLogin = (data: LoginInput): LoginFormErrors => {
    const errors: LoginFormErrors = {};
    const email = data.email.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) errors.email = "Please enter a valid email address.";
    if (!data.password) {
        errors.password = "Please enter your password.";
    } else if (data.password.length > 128) {
        errors.password = "Password must not exceed 128 characters.";
    }
    return errors;
};
import { BLOOD_GROUPS } from "../types/user";
import { isValidLocation } from "./locations";
import { isValidAvatarUrl } from "./image";
import type { ProfileInput, ProfileFormErrors } from "../types/profile";

export const validateProfile = (input: ProfileInput): ProfileFormErrors => {
    const errors: ProfileFormErrors = {};
    if (input.name.trim().length < 2 || input.name.trim().length > 80) errors.name = "Name must contain 2 to 80 characters.";
    if (!isValidAvatarUrl(input.image)) errors.image = "A valid profile image is required.";
    if (!BLOOD_GROUPS.includes(input.bloodGroup)) errors.bloodGroup = "Select a valid blood group.";
    if (!input.district) errors.district = "Select your district.";
    if (!input.upazila || !isValidLocation(input.district, input.upazila)) errors.upazila = "Select a valid upazila.";
    return errors;
};
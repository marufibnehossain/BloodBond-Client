import { BLOOD_GROUPS } from "../types/user";
import { isValidLocation } from "./locations";
import { isValidDonationDateTime } from "./donation-date";
import type { DonationRequestFormData, DonationRequestFormErrors } from "../types/donation";

export const validateDonationRequest = (input: DonationRequestFormData): DonationRequestFormErrors => {
    const errors: DonationRequestFormErrors = {};
    if (input.recipientName.trim().length < 2 || input.recipientName.trim().length > 80) errors.recipientName = "Enter a recipient name containing 2 to 80 characters.";
    if (!input.recipientDistrict) errors.recipientDistrict = "Select a district.";
    if (!input.recipientUpazila || !isValidLocation(input.recipientDistrict, input.recipientUpazila)) errors.recipientUpazila = "Select a valid upazila.";
    if (input.hospitalName.trim().length < 2 || input.hospitalName.trim().length > 150) errors.hospitalName = "Enter a valid hospital name.";
    if (input.fullAddress.trim().length < 5 || input.fullAddress.trim().length > 300) errors.fullAddress = "Address must contain 5 to 300 characters.";
    if (!input.bloodGroup || !BLOOD_GROUPS.includes(input.bloodGroup)) errors.bloodGroup = "Select a blood group.";
    if (!input.donationDate) errors.donationDate = "Select a donation date.";
    if (!input.donationTime) errors.donationTime = "Select a donation time.";
    if (input.donationDate && input.donationTime && !isValidDonationDateTime(input.donationDate, input.donationTime)) errors.donationTime = "Donation date and time must be valid and in the future.";
    if (input.requestMessage.trim().length < 10 || input.requestMessage.trim().length > 1000) errors.requestMessage = "Message must contain 10 to 1000 characters.";
    return errors;
};
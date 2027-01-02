"use client";

import { apiRequest } from "./client";
import type { DonationRequestInput, CreateDonationResponse } from "../../types/donation";

export const createDonationRequest = (input: DonationRequestInput) => apiRequest<CreateDonationResponse>("/donation-requests", {
    method: "POST",
    body: JSON.stringify(input)
}, true);
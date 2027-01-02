"use client";

import { apiRequest } from "./client";
import type { UserProfile, ProfileInput } from "../../types/profile";

export const getProfile = () => apiRequest<UserProfile>("/users/me/profile", { method: "GET" }, true);

export const updateProfile = (input: ProfileInput) => apiRequest<UserProfile>("/users/me/profile", {
    method: "PATCH",
    body: JSON.stringify(input)
}, true);
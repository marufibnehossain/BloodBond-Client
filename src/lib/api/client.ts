"use client";

import { authClient } from "../auth-client";
import { ApiError } from "../api-error";
import type { ApiResponse } from "../../types/api";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const apiRequest = async <T>(endpoint: string, options: RequestInit = {}, authenticated = false): Promise<T> => {
    if (!API_URL) throw new ApiError("API URL is not configured.", 500);
    if (!endpoint.startsWith("/") || endpoint.startsWith("//")) throw new ApiError("Invalid API endpoint.", 400);

    const headers = new Headers(options.headers);
    headers.set("Accept", "application/json");

    if (typeof options.body === "string" && !headers.has("Content-Type")) {
        headers.set("Content-Type", "application/json");
    }

    if (authenticated) {
        const { data, error } = await authClient.token();
        if (error || !data?.token) {
            throw new ApiError(error?.message || "Unable to authenticate your request.", error?.status || 401);
        }
        headers.set("Authorization", `Bearer ${data.token}`);
    }

    const response = await fetch(`${API_URL.replace(/\/+$/, "")}${endpoint}`, {
        ...options,
        headers,
        cache: "no-store",
        credentials: "omit",
        redirect: "error"
    });

    let result: ApiResponse<T>;

    try {
        result = await response.json();
    } catch {
        throw new ApiError("The server returned an invalid response.", response.status);
    }

    if (!result.success) throw new ApiError(result.message || "Request failed.", response.status);
    if (!response.ok) throw new ApiError(result.message || "Request failed.", response.status);

    return result.data;
};
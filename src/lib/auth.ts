import "server-only";
import { betterAuth } from "better-auth";
import { jwt } from "better-auth/plugins";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { APIError } from "better-auth/api";
import { client, db } from "./mongodb";
import { BLOOD_GROUPS, type BloodGroup } from "../types/user";
import { isValidLocation } from "./locations";
import { isValidAvatarUrl } from "./image";

export const auth = betterAuth({
    database: mongodbAdapter(db, { client }),
    baseURL: process.env.BETTER_AUTH_URL,
    secret: process.env.BETTER_AUTH_SECRET,
    plugins: [
        jwt({
            jwks: {
                keyPairConfig: {
                    alg: "EdDSA",
                    crv: "Ed25519"
                }
            },
            jwt: {
                issuer: process.env.BETTER_AUTH_URL,
                audience: process.env.BETTER_AUTH_URL,
                expirationTime: "5m",
                definePayload: ({ user }) => ({
                    sub: user.id
                })
            }
        })
    ],
    emailAndPassword: {
        enabled: true,
        requireEmailVerification: false,
        minPasswordLength: 8,
        maxPasswordLength: 128
    },
    user: {
        additionalFields: {
            bloodGroup: {
                type: "string",
                required: true,
                input: true
            },
            district: {
                type: "string",
                required: true,
                input: true
            },
            upazila: {
                type: "string",
                required: true,
                input: true
            },
            role: {
                type: "string",
                required: true,
                defaultValue: "donor",
                input: false
            },
            status: {
                type: "string",
                required: true,
                defaultValue: "active",
                input: false
            }
        }
    },
    databaseHooks: {
        user: {
            create: {
                before: async (user) => {
                    const name = user.name.trim();
                    if (name.length < 2 || name.length > 80) {
                        throw new APIError("BAD_REQUEST", { message: "Name must contain between 2 and 80 characters." });
                    }
                    if (typeof user.bloodGroup !== "string" || !BLOOD_GROUPS.includes(user.bloodGroup as BloodGroup)) {
                        throw new APIError("BAD_REQUEST", { message: "Please select a valid blood group." });
                    }
                    if (typeof user.district !== "string" || typeof user.upazila !== "string" || !isValidLocation(user.district, user.upazila)) {
                        throw new APIError("BAD_REQUEST", { message: "Please select a valid district and upazila." });
                    }
                    if (typeof user.image !== "string" || !isValidAvatarUrl(user.image)) {
                        throw new APIError("BAD_REQUEST", { message: "Please provide a valid profile image." });
                    }
                    return {
                        data: {
                            ...user,
                            name,
                            role: "donor",
                            status: "active"
                        }
                    };
                }
            },
            update: {
                before: async (user) => {
                    if (["name", "image", "bloodGroup", "district", "upazila", "role", "status"].some(field => Object.prototype.hasOwnProperty.call(user, field))) {
                        throw new APIError("BAD_REQUEST", { message: "Use the authorized profile management endpoint." });
                    }
                }
            }
        }
    }
});
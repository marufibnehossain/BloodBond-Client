import "server-only";
import { headers } from "next/headers";
import { auth } from "./auth";
import { connectMongoDB } from "./mongodb";

export const getServerSession = async () => {
    await connectMongoDB();

    return auth.api.getSession({
        headers: await headers(),
        query: {
            disableCookieCache: true
        }
    });
};
import { NextRequest, NextResponse } from "next/server";
import { connectMongoDB, db } from "../../../lib/mongodb";
import { validateContact } from "../../../lib/contact-validation";
import { allowContactRequest } from "../../../lib/contact-rate-limit";
import type { ContactInput } from "../../../types/contact";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
    try {
        const origin = request.headers.get("origin");

        if (!process.env.BETTER_AUTH_URL || origin !== process.env.BETTER_AUTH_URL) {
            return NextResponse.json({ success: false, message: "Request origin is not allowed." }, { status: 403 });
        }

        const contentType = request.headers.get("content-type") || "";

        if (!contentType.toLowerCase().startsWith("application/json")) {
            return NextResponse.json({ success: false, message: "Invalid content type." }, { status: 415 });
        }

        const contentLength = Number(request.headers.get("content-length"));

        if (!Number.isSafeInteger(contentLength) || contentLength <= 0) {
            return NextResponse.json({ success: false, message: "Content length is required." }, { status: 411 });
        }
        if (contentLength > 16384) {
            return NextResponse.json({ success: false, message: "Request is too large." }, { status: 413 });
        }

        const ip = request.headers.get("x-real-ip") || request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";

        if (!allowContactRequest(ip)) {
            return NextResponse.json({ success: false, message: "Too many requests. Please try again later." }, { status: 429 });
        }

        const body: unknown = await request.json().catch(() => null);

        if (!body || typeof body !== "object" || Array.isArray(body)) {
            return NextResponse.json({ success: false, message: "Invalid request body." }, { status: 400 });
        }

        const data = body as Record<string, unknown>;

        if (typeof data.name !== "string" || typeof data.email !== "string" || typeof data.subject !== "string" || typeof data.message !== "string") {
            return NextResponse.json({ success: false, message: "Invalid contact information." }, { status: 400 });
        }

        const input: ContactInput = {
            name: data.name.trim(),
            email: data.email.trim().toLowerCase(),
            subject: data.subject.trim(),
            message: data.message.trim()
        };

        const errors = validateContact(input);

        if (Object.keys(errors).length > 0) {
            return NextResponse.json({ success: false, message: "Please provide valid contact information." }, { status: 400 });
        }

        await connectMongoDB();
        await db.collection("contactMessages").insertOne({
            ...input,
            status: "unread",
            createdAt: new Date()
        });

        return NextResponse.json({ success: true, message: "Your message has been received." }, { status: 201 });
    } catch (error) {
        console.error("Contact submission failed:", error instanceof Error ? error.name : "Unknown error");
        return NextResponse.json({ success: false, message: "Unable to send your message. Please try again." }, { status: 500 });
    }
}
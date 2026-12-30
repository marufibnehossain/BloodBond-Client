import { NextResponse } from "next/server";
import sharp from "sharp";
import { MAX_AVATAR_DIMENSION, MAX_UPLOAD_SIZE } from "../../../constants/image";
import { validateUploadImage, isValidAvatarUrl } from "../../../lib/image";
import { allowImageUpload } from "../../../lib/upload-rate-limit";
import type { ImageUploadResponse, ImgBBResponse } from "../../../types/image";

export const runtime = "nodejs";

const errorResponse = (message: string, status: number) => {
    return NextResponse.json<ImageUploadResponse>({ success: false, message }, { status });
};

export const POST = async (request: Request) => {
    const apiKey = process.env.IMGBB_API_KEY;
    const allowedOrigin = process.env.BETTER_AUTH_URL;
    if (!apiKey || !allowedOrigin) return errorResponse("Image upload is not configured.", 500);
    if (request.headers.get("origin") !== new URL(allowedOrigin).origin) return errorResponse("Invalid request origin.", 403);

    const ip = request.headers.get("x-real-ip") || request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
    if (!allowImageUpload(ip)) return errorResponse("Too many upload attempts. Please try again later.", 429);

    const contentLength = Number(request.headers.get("content-length"));
    if (!Number.isFinite(contentLength) || contentLength <= 0) return errorResponse("Invalid request size.", 411);
    if (contentLength > MAX_UPLOAD_SIZE + 16 * 1024) return errorResponse("Upload request is too large.", 413);
    if (!request.headers.get("content-type")?.startsWith("multipart/form-data")) return errorResponse("Invalid request format.", 415);

    try {
        const formData = await request.formData();
        const images = formData.getAll("image");
        const file = images[0];
        if (images.length !== 1 || !(file instanceof File)) return errorResponse("Please provide one image.", 400);

        const validationError = validateUploadImage(file);
        if (validationError) return errorResponse(validationError, 400);

        let optimizedImage: Buffer;
        try {
            const image = sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 4096 * 4096 });
            const metadata = await image.metadata();
            if (!metadata.format || !["jpeg", "png", "webp"].includes(metadata.format) || (metadata.pages ?? 1) > 1) return errorResponse("Unsupported image format.", 400);
            optimizedImage = await image.rotate().resize(MAX_AVATAR_DIMENSION, MAX_AVATAR_DIMENSION, { fit: "inside", withoutEnlargement: true }).webp({ quality: 85 }).toBuffer();
        } catch {
            return errorResponse("The uploaded file is not a valid image.", 400);
        }
        if (optimizedImage.length > MAX_UPLOAD_SIZE) return errorResponse("Optimized image is too large.", 400);

        const uploadData = new FormData();
        uploadData.append("key", apiKey);
        uploadData.append("image", new Blob([new Uint8Array(optimizedImage)], { type: "image/webp" }), "avatar.webp");

        const response = await fetch("https://api.imgbb.com/1/upload", {
            method: "POST",
            body: uploadData,
            signal: AbortSignal.timeout(20000)
        });

        const result: ImgBBResponse = await response.json();
        if (!response.ok || !result.success || !result.data?.url || !isValidAvatarUrl(result.data.url)) return errorResponse("Image hosting service failed to upload the image.", 502);

        return NextResponse.json<ImageUploadResponse>({ success: true, data: { url: result.data.url } }, { status: 200 });
    } catch (error) {
        console.error("Avatar upload failed:", error instanceof Error ? error.name : "Unknown error");
        return errorResponse("Unable to upload the image. Please try again.", 500);
    }
};
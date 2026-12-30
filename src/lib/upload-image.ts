import { validateUploadImage } from "./image";
import type { ImageUploadResponse } from "../types/image";

export const uploadAvatar = async (file: File): Promise<string> => {
    const validationError = validateUploadImage(file);
    if (validationError) throw new Error(validationError);

    const formData = new FormData();
    formData.append("image", file);

    const response = await fetch("/api/upload-image", {
        method: "POST",
        body: formData
    });

    const result: ImageUploadResponse = await response.json();
    if (!result.success) throw new Error(result.message);
    if (!response.ok) throw new Error("Image upload failed.");

    return result.data.url;
};
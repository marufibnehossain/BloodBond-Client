import { ALLOWED_IMAGE_TYPES, MAX_IMAGE_SIZE, MAX_UPLOAD_SIZE } from "../constants/image";

export const validateImage = (file: File, maxSize = MAX_IMAGE_SIZE): string | null => {
    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) return "Please select a JPEG, PNG or WebP image.";
    if (file.size === 0) return "The selected image is empty.";
    if (file.size > maxSize) return `Image size must not exceed ${maxSize / 1024 / 1024} MB.`;
    return null;
};

export const validateUploadImage = (file: File): string | null => {
    return validateImage(file, MAX_UPLOAD_SIZE);
};

export const isValidAvatarUrl = (value: string): boolean => {
    try {
        const url = new URL(value);
        return url.protocol === "https:" && url.hostname === "i.ibb.co" && !url.username && !url.password && !url.port;
    } catch {
        return false;
    }
};
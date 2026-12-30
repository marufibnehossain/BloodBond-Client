import imageCompression from "browser-image-compression";
import { MAX_AVATAR_DIMENSION, TARGET_IMAGE_SIZE_MB } from "../constants/image";
import { validateImage, validateUploadImage } from "./image";

export const compressAvatar = async (file: File): Promise<File> => {
    const validationError = validateImage(file);
    if (validationError) throw new Error(validationError);

    const compressedImage = await imageCompression(file, {
        maxSizeMB: TARGET_IMAGE_SIZE_MB,
        maxWidthOrHeight: MAX_AVATAR_DIMENSION,
        useWebWorker: true,
        fileType: "image/webp",
        initialQuality: 0.85,
        preserveExif: false
    });

    const optimizedFile = new File([compressedImage], "avatar.webp", { type: "image/webp" });
    const uploadError = validateUploadImage(optimizedFile);
    if (uploadError) throw new Error(uploadError);

    return optimizedFile;
};
export interface ImageUploadData {
    url: string;
}

export type ImageUploadResponse =
    | { success: true; data: ImageUploadData }
    | { success: false; message: string };

export interface ImgBBResponse {
    success: boolean;
    status: number;
    data?: {
        url: string;
    };
    error?: {
        message: string;
    };
}

export interface AvatarUploaderProps {
    value: File | null;
    onChange: (file: File | null) => void;
    disabled?: boolean;
}
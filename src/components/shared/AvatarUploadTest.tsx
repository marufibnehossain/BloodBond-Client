"use client";

import { useState } from "react";
import Image from "next/image";
import { LoaderCircle } from "lucide-react";
import AvatarUploader from "./AvatarUploader";
import { Button } from "../ui/button";
import { uploadAvatar } from "../../lib/upload-image";

export default function AvatarUploadTest() {
    const [file, setFile] = useState<File | null>(null);
    const [imageUrl, setImageUrl] = useState("");
    const [isUploading, setIsUploading] = useState(false);
    const [error, setError] = useState("");

    const handleUpload = async () => {
        if (!file) return;
        setIsUploading(true);
        setError("");
        setImageUrl("");

        try {
            const url = await uploadAvatar(file);
            setImageUrl(url);
        } catch (error) {
            setError(error instanceof Error ? error.message : "Image upload failed.");
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div className="space-y-4 rounded-xl border bg-card p-6">
            <h2 className="text-xl font-semibold">Avatar Upload Test</h2>
            <AvatarUploader value={file} onChange={setFile} disabled={isUploading} />
            <Button type="button" onClick={handleUpload} disabled={!file || isUploading}>
                {isUploading && <LoaderCircle className="size-4 animate-spin" />}
                {isUploading ? "Uploading..." : "Test Upload"}
            </Button>
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            {imageUrl && (
                <div className="space-y-3">
                    <p className="text-sm font-medium text-success">Image uploaded successfully.</p>
                    <Image src={imageUrl} alt="Uploaded avatar" width={128} height={128} className="size-32 rounded-full object-cover" />
                    <a href={imageUrl} target="_blank" rel="noopener noreferrer" className="block break-all text-sm text-primary underline">{imageUrl}</a>
                </div>
            )}
        </div>
    );
}
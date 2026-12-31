"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { Camera, LoaderCircle, UserRound, X } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { compressAvatar } from "../../lib/compress-image";
import type { AvatarUploaderProps } from "../../types/image";

export default function AvatarUploader({ value, onChange, onProcessingChange, disabled = false }: AvatarUploaderProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [preview, setPreview] = useState("");
    const [isCompressing, setIsCompressing] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!value) return;

        const reader = new FileReader();
        reader.onload = () => {
            if (typeof reader.result === "string") setPreview(reader.result);
        };
        reader.readAsDataURL(value);

        return () => {
            reader.onload = null;
            if (reader.readyState === FileReader.LOADING) reader.abort();
        };
    }, [value]);

    const handleImageChange = async (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (!file) return;
        setError("");
        setIsCompressing(true);
        onProcessingChange?.(true);

        try {
            const optimizedImage = await compressAvatar(file);
            onChange(optimizedImage);
        } catch (error) {
            setError(error instanceof Error ? error.message : "Unable to process the image.");
        } finally {
            setIsCompressing(false);
            onProcessingChange?.(false);
        }
    };

    const handleRemove = () => {
        onChange(null);
        setError("");
        setPreview("");
    };

    return (
        <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-4">
                <div className="relative">
                    <Avatar className="size-24 border-2 border-border">
                        {value && preview && <AvatarImage src={preview} alt="Profile image preview" className="object-cover" />}
                        <AvatarFallback className="bg-muted">
                            <UserRound className="size-10 text-muted-foreground" />
                        </AvatarFallback>
                    </Avatar>
                    {value && (
                        <Button type="button" variant="destructive" size="icon" className="absolute -right-1 -top-1 size-7 rounded-full" onClick={handleRemove} disabled={disabled || isCompressing} aria-label="Remove profile image">
                            <X className="size-4" />
                        </Button>
                    )}
                </div>
                <div className="space-y-2">
                    <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={handleImageChange} disabled={disabled || isCompressing} />
                    <Button type="button" variant="outline" onClick={() => inputRef.current?.click()} disabled={disabled || isCompressing}>
                        {isCompressing ? <LoaderCircle className="size-4 animate-spin" /> : <Camera className="size-4" />}
                        {isCompressing ? "Processing..." : value ? "Change photo" : "Upload photo"}
                    </Button>
                    <p className="text-xs text-muted-foreground">JPEG, PNG or WebP. Max 5 MB.</p>
                    {value && <p className="text-xs text-success">Optimized image: {(value.size / 1024).toFixed(1)} KB</p>}
                </div>
            </div>
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        </div>
    );
}
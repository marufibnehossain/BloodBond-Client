"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, LoaderCircle, Pencil, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../../ui/button";
import DashboardPageHeader from "../DashboardPageHeader";
import AvatarUploader from "../../shared/AvatarUploader";
import ProfileSummary from "./ProfileSummary";
import ProfileForm from "./ProfileForm";
import { getProfile, updateProfile } from "../../../lib/api/profile";
import { validateProfile } from "../../../lib/profile-validation";
import { uploadAvatar } from "../../../lib/upload-image";
import useAuth from "../../../hooks/useAuth";
import type { UserProfile, ProfileInput, ProfileFormErrors } from "../../../types/profile";

const toFormData = (profile: UserProfile): ProfileInput => ({
    name: profile.name,
    image: profile.image,
    bloodGroup: profile.bloodGroup,
    district: profile.district,
    upazila: profile.upazila
});

export default function ProfileManager() {
    const router = useRouter();
    const { refetch } = useAuth();
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [formData, setFormData] = useState<ProfileInput | null>(null);
    const [errors, setErrors] = useState<ProfileFormErrors>({});
    const [avatar, setAvatar] = useState<File | null>(null);
    const [uploadedAvatar, setUploadedAvatar] = useState<{ file: File; url: string } | null>(null);
    const [isEditing, setIsEditing] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [isProcessingAvatar, setIsProcessingAvatar] = useState(false);
    const [loadError, setLoadError] = useState("");
    const [saveError, setSaveError] = useState("");
    const [reloadKey, setReloadKey] = useState(0);

    useEffect(() => {
        let cancelled = false;
        const loadProfile = async () => {
            try {
                const data = await getProfile();
                if (cancelled) return;
                setProfile(data);
                setFormData(toFormData(data));
            } catch (error) {
                if (!cancelled) setLoadError(error instanceof Error ? error.message : "Unable to load your profile.");
            } finally {
                if (!cancelled) setIsLoading(false);
            }
        };
        void loadProfile();
        return () => { cancelled = true; };
    }, [reloadKey]);

    const startEditing = () => {
        if (!profile) return;
        setFormData(toFormData(profile));
        setErrors({});
        setSaveError("");
        setAvatar(null);
        setUploadedAvatar(null);
        setIsProcessingAvatar(false);
        setIsEditing(true);
    };

    const cancelEditing = () => {
        if (!profile || isSaving) return;
        setFormData(toFormData(profile));
        setErrors({});
        setSaveError("");
        setAvatar(null);
        setUploadedAvatar(null);
        setIsProcessingAvatar(false);
        setIsEditing(false);
    };

    const updateField = <K extends keyof ProfileInput>(field: K, value: ProfileInput[K]) => {
        setFormData(previous => {
            if (!previous) return previous;
            if (field === "district") return { ...previous, district: value as string, upazila: "" };
            return { ...previous, [field]: value };
        });
        setErrors(previous => ({ ...previous, [field]: undefined, ...(field === "district" ? { upazila: undefined } : {}) }));
        setSaveError("");
    };

    const handleAvatarChange = (file: File | null) => {
        setAvatar(file);
        setUploadedAvatar(null);
        setErrors(previous => ({ ...previous, image: undefined }));
        setSaveError("");
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!formData || !isEditing || isSaving || isProcessingAvatar) return;
        const validationErrors = validateProfile(formData);
        setErrors(validationErrors);
        setSaveError("");
        if (Object.keys(validationErrors).length > 0) return;
        setIsSaving(true);

        try {
            let image = formData.image;
            if (avatar) {
                if (uploadedAvatar?.file === avatar) {
                    image = uploadedAvatar.url;
                } else {
                    image = await uploadAvatar(avatar);
                    setUploadedAvatar({ file: avatar, url: image });
                }
            }

            const updated = await updateProfile({ ...formData, name: formData.name.trim(), image });
            setProfile(updated);
            setFormData(toFormData(updated));
            setAvatar(null);
            setUploadedAvatar(null);
            setErrors({});
            setIsEditing(false);
            toast.success("Profile updated successfully.");

            try {
                await refetch();
            } catch {
                toast.info("Refresh the page if your account information has not updated.");
            }
            router.refresh();
        } catch (error) {
            setSaveError(error instanceof Error ? error.message : "Unable to update your profile.");
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) {
        return (
            <>
                <DashboardPageHeader title="My Profile" description="View and manage your personal information." />
                <div role="status" className="flex min-h-64 items-center justify-center gap-3 rounded-2xl border bg-card text-sm text-muted-foreground">
                    <LoaderCircle className="size-5 animate-spin text-primary" />
                    Loading your profile...
                </div>
            </>
        );
    }

    if (loadError || !profile || !formData) {
        return (
            <>
                <DashboardPageHeader title="My Profile" description="View and manage your personal information." />
                <div className="flex flex-col items-center gap-4 rounded-2xl border bg-card p-10 text-center">
                    <AlertCircle className="size-10 text-destructive" />
                    <h2 className="text-lg font-semibold">Unable to load profile</h2>
                    <p role="alert" className="text-sm text-muted-foreground">{loadError || "Your profile is currently unavailable."}</p>
                    <Button variant="outline" onClick={() => { setLoadError(""); setIsLoading(true); setReloadKey(previous => previous + 1); }}>
                        <RefreshCw className="size-4" />
                        Try Again
                    </Button>
                </div>
            </>
        );
    }

    return (
        <>
            <DashboardPageHeader title="My Profile" description="View and manage your personal information." action={!isEditing && <Button onClick={startEditing}><Pencil className="size-4" /> Edit Profile</Button>} />
            <div className="space-y-6">
                <ProfileSummary profile={profile} />
                {isEditing && (
                    <section className="rounded-2xl border bg-card p-5 sm:p-8">
                        <h2 className="text-lg font-semibold">Profile photograph</h2>
                        <p className="mt-1 mb-5 text-sm text-muted-foreground">Select a new photograph or keep your current one.</p>
                        <fieldset disabled={isSaving}>
                            <AvatarUploader value={avatar} onChange={handleAvatarChange} onProcessingChange={setIsProcessingAvatar} />
                        </fieldset>
                        {errors.image && <p className="mt-2 text-xs text-destructive">{errors.image}</p>}
                    </section>
                )}
                {saveError && <p role="alert" className="rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-sm text-destructive">{saveError}</p>}
                <ProfileForm profile={profile} formData={formData} errors={errors} isEditing={isEditing} isSaving={isSaving} isProcessingAvatar={isProcessingAvatar} onChange={updateField} onSubmit={handleSubmit} onCancel={cancelEditing} />
            </div>
        </>
    );
}
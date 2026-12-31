"use client";

import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { NativeSelect, NativeSelectOption } from "../ui/native-select";
import AvatarUploader from "../shared/AvatarUploader";
import PasswordInput from "./PasswordInput";
import { authClient } from "../../lib/auth-client";
import { uploadAvatar } from "../../lib/upload-image";
import { validateRegistration } from "../../lib/auth-validation";
import { districts, getUpazilasByDistrict } from "../../lib/locations";
import { BLOOD_GROUPS, type BloodGroup } from "../../types/user";
import type { RegisterFormData, RegisterFormErrors } from "../../types/auth";
import { getSafeRedirect } from "../../lib/redirect";

const initialFormData: RegisterFormData = {
    name: "",
    email: "",
    avatar: null,
    bloodGroup: "",
    district: "",
    upazila: "",
    password: "",
    confirmPassword: ""
};

export default function RegisterForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const destination = getSafeRedirect(searchParams.get("redirect"));
    const [formData, setFormData] = useState<RegisterFormData>(initialFormData);
    const [errors, setErrors] = useState<RegisterFormErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isProcessingAvatar, setIsProcessingAvatar] = useState(false);
    const [submitStage, setSubmitStage] = useState("");
    const [submitError, setSubmitError] = useState("");
    const [uploadedAvatar, setUploadedAvatar] = useState<{ file: File; url: string } | null>(null);
    const filteredUpazilas = getUpazilasByDistrict(formData.district);

    const updateField = <K extends keyof RegisterFormData>(field: K, value: RegisterFormData[K]) => {
        setFormData(previous => ({ ...previous, [field]: value }));
        setErrors(previous => ({ ...previous, [field]: undefined }));
        setSubmitError("");
    };

    const handleDistrictChange = (district: string) => {
        setFormData(previous => ({ ...previous, district, upazila: "" }));
        setErrors(previous => ({ ...previous, district: undefined, upazila: undefined }));
        setSubmitError("");
    };

    const handleAvatarChange = (file: File | null) => {
        updateField("avatar", file);
        setUploadedAvatar(null);
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (isSubmitting || isProcessingAvatar) return;
        setSubmitError("");

        const validationErrors = validateRegistration(formData);
        setErrors(validationErrors);
        if (Object.keys(validationErrors).length > 0 || !formData.avatar || !formData.bloodGroup) {
            toast.error("Please correct the highlighted fields.");
            return;
        }
        setIsSubmitting(true);

        try {
            let imageUrl = uploadedAvatar?.file === formData.avatar ? uploadedAvatar.url : "";
            if (!imageUrl) {
                setSubmitStage("Uploading profile photo...");
                imageUrl = await uploadAvatar(formData.avatar);
                setUploadedAvatar({ file: formData.avatar, url: imageUrl });
            }
            setSubmitStage("Creating your account...");

            const { error } = await authClient.signUp.email({
                name: formData.name.trim(),
                email: formData.email.trim().toLowerCase(),
                image: imageUrl,
                bloodGroup: formData.bloodGroup,
                district: formData.district,
                upazila: formData.upazila,
                password: formData.password
            });

            if (error) throw new Error(error.message || "Unable to create your account.");
            toast.success("Welcome to BloodBond! Your account has been created.");
            router.replace(destination);
            router.refresh();
        } catch (error) {
            const message = error instanceof Error ? error.message : "Registration failed. Please try again.";
            setSubmitError(message);
            toast.error(message);
        } finally {
            setIsSubmitting(false);
            setSubmitStage("");
        }
    };

    return (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <fieldset disabled={isSubmitting} className="space-y-5">
                <div className="space-y-2">
                    <Label>Profile photo <span className="text-primary">*</span></Label>
                    <AvatarUploader value={formData.avatar} onChange={handleAvatarChange} onProcessingChange={setIsProcessingAvatar} disabled={isSubmitting} />
                    {errors.avatar && <p role="alert" className="text-xs text-destructive">{errors.avatar}</p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="name">Full name <span className="text-primary">*</span></Label>
                    <Input id="name" name="name" placeholder="Enter your full name" autoComplete="name" maxLength={80} className="h-11" value={formData.name} onChange={event => updateField("name", event.target.value)} aria-invalid={!!errors.name} required />
                    {errors.name && <p role="alert" className="text-xs text-destructive">{errors.name}</p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Email address <span className="text-primary">*</span></Label>
                    <Input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" maxLength={254} className="h-11" value={formData.email} onChange={event => updateField("email", event.target.value)} aria-invalid={!!errors.email} required />
                    {errors.email && <p role="alert" className="text-xs text-destructive">{errors.email}</p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="bloodGroup">Blood group <span className="text-primary">*</span></Label>
                    <NativeSelect id="bloodGroup" name="bloodGroup" className="h-11 w-full" value={formData.bloodGroup} onChange={event => updateField("bloodGroup", event.target.value as BloodGroup | "")} aria-invalid={!!errors.bloodGroup} required>
                        <NativeSelectOption value="">Select your blood group</NativeSelectOption>
                        {BLOOD_GROUPS.map(group => <NativeSelectOption key={group} value={group}>{group}</NativeSelectOption>)}
                    </NativeSelect>
                    {errors.bloodGroup && <p role="alert" className="text-xs text-destructive">{errors.bloodGroup}</p>}
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="min-w-0 space-y-2">
                        <Label htmlFor="district">District <span className="text-primary">*</span></Label>
                        <NativeSelect id="district" name="district" className="h-11 w-full" value={formData.district} onChange={event => handleDistrictChange(event.target.value)} aria-invalid={!!errors.district} required>
                            <NativeSelectOption value="">Select district</NativeSelectOption>
                            {districts.map(district => <NativeSelectOption key={district.id} value={district.id}>{district.name}</NativeSelectOption>)}
                        </NativeSelect>
                        {errors.district && <p role="alert" className="text-xs text-destructive">{errors.district}</p>}
                    </div>
                    <div className="min-w-0 space-y-2">
                        <Label htmlFor="upazila">Upazila <span className="text-primary">*</span></Label>
                        <NativeSelect id="upazila" name="upazila" className="h-11 w-full" value={formData.upazila} onChange={event => updateField("upazila", event.target.value)} disabled={!formData.district || isSubmitting} aria-invalid={!!errors.upazila} required>
                            <NativeSelectOption value="">Select upazila</NativeSelectOption>
                            {filteredUpazilas.map(upazila => <NativeSelectOption key={upazila.id} value={upazila.id}>{upazila.name}</NativeSelectOption>)}
                        </NativeSelect>
                        {errors.upazila && <p role="alert" className="text-xs text-destructive">{errors.upazila}</p>}
                    </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="password">Password <span className="text-primary">*</span></Label>
                        <PasswordInput id="password" name="password" placeholder="Create password" autoComplete="new-password" maxLength={128} value={formData.password} onChange={event => updateField("password", event.target.value)} aria-invalid={!!errors.password} required />
                        {errors.password ? <p role="alert" className="text-xs text-destructive">{errors.password}</p> : <p className="text-xs text-muted-foreground">At least 8 characters.</p>}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="confirmPassword">Confirm password <span className="text-primary">*</span></Label>
                        <PasswordInput id="confirmPassword" name="confirmPassword" placeholder="Repeat password" autoComplete="new-password" maxLength={128} value={formData.confirmPassword} onChange={event => updateField("confirmPassword", event.target.value)} aria-invalid={!!errors.confirmPassword} required />
                        {errors.confirmPassword && <p role="alert" className="text-xs text-destructive">{errors.confirmPassword}</p>}
                    </div>
                </div>
            </fieldset>
            {submitError && <p role="alert" className="rounded-lg border border-destructive/20 bg-destructive/5 p-3 text-sm text-destructive">{submitError}</p>}
            <Button type="submit" className="h-11 w-full cursor-pointer" disabled={isSubmitting || isProcessingAvatar}>
                {isSubmitting ? <LoaderCircle className="size-4 animate-spin" /> : null}
                {isSubmitting ? submitStage : isProcessingAvatar ? "Processing profile photo..." : "Create account"}
                {!isSubmitting && !isProcessingAvatar && <ArrowRight className="size-4" />}
            </Button>
            <p className="text-center text-sm text-muted-foreground">Already have an account? <Link href={`/sign-in?redirect=${encodeURIComponent(destination)}`} className="font-semibold text-primary hover:underline">Sign in</Link></p>
        </form>
    );
}
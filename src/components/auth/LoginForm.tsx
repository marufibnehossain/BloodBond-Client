"use client";

import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import PasswordInput from "./PasswordInput";
import { authClient } from "../../lib/auth-client";
import { validateLogin } from "../../lib/auth-validation";
import type { LoginInput, LoginFormErrors } from "../../types/auth";
import { getSafeRedirect } from "../../lib/redirect";

const initialFormData: LoginInput = {
    email: "",
    password: ""
};

export default function LoginForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const destination = getSafeRedirect(searchParams.get("redirect"));
    const [formData, setFormData] = useState<LoginInput>(initialFormData);
    const [errors, setErrors] = useState<LoginFormErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState("");

    const updateField = (field: keyof LoginInput, value: string) => {
        setFormData(previous => ({ ...previous, [field]: value }));
        setErrors(previous => ({ ...previous, [field]: undefined }));
        setSubmitError("");
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (isSubmitting) return;
        setSubmitError("");

        const validationErrors = validateLogin(formData);
        setErrors(validationErrors);
        if (Object.keys(validationErrors).length > 0) {
            toast.error("Please correct the highlighted fields.");
            return;
        }
        setIsSubmitting(true);

        try {
            const { error } = await authClient.signIn.email({
                email: formData.email.trim().toLowerCase(),
                password: formData.password
            });

            if (error) {
                if (error.status === 401) throw new Error("Invalid email or password.");
                throw new Error(error.message || "Unable to sign in. Please try again.");
            }
            toast.success("Welcome back to BloodBond!");
            router.replace(destination);
            router.refresh();
        } catch (error) {
            const message = error instanceof Error ? error.message : "Login failed. Please try again.";
            setSubmitError(message);
            toast.error(message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <fieldset disabled={isSubmitting} className="space-y-5">
                <div className="space-y-2">
                    <Label htmlFor="email">Email address <span className="text-primary">*</span></Label>
                    <Input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" maxLength={254} className="h-11" value={formData.email} onChange={event => updateField("email", event.target.value)} aria-invalid={!!errors.email} required />
                    {errors.email && <p role="alert" className="text-xs text-destructive">{errors.email}</p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="password">Password <span className="text-primary">*</span></Label>
                    <PasswordInput id="password" name="password" placeholder="Enter your password" autoComplete="current-password" maxLength={128} value={formData.password} onChange={event => updateField("password", event.target.value)} aria-invalid={!!errors.password} required />
                    {errors.password && <p role="alert" className="text-xs text-destructive">{errors.password}</p>}
                </div>
            </fieldset>
            {submitError && <p role="alert" className="rounded-lg border border-destructive/20 bg-destructive/5 p-3 text-sm text-destructive">{submitError}</p>}
            <Button type="submit" className="h-11 w-full cursor-pointer" disabled={isSubmitting}>
                {isSubmitting && <LoaderCircle className="size-4 animate-spin" />}
                {isSubmitting ? "Signing in..." : "Sign in"}
                {!isSubmitting && <ArrowRight className="size-4" />}
            </Button>
            <p className="text-center text-sm text-muted-foreground">Don&apos;t have an account? <Link href={`/sign-up?redirect=${encodeURIComponent(destination)}`} className="font-semibold text-primary hover:underline">Become a donor</Link></p>
        </form>
    );
}
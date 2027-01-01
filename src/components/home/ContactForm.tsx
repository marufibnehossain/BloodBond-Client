"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { LoaderCircle, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { validateContact } from "../../lib/contact-validation";
import type { ContactInput, ContactFormErrors } from "../../types/contact";

const initialForm: ContactInput = {
    name: "",
    email: "",
    subject: "",
    message: ""
};

export default function ContactForm() {
    const [formData, setFormData] = useState<ContactInput>(initialForm);
    const [errors, setErrors] = useState<ContactFormErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState("");

    const updateField = (field: keyof ContactInput, value: string) => {
        setFormData(previous => ({ ...previous, [field]: value }));
        setErrors(previous => ({ ...previous, [field]: undefined }));
        setSubmitError("");
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (isSubmitting) return;

        const validationErrors = validateContact(formData);
        setErrors(validationErrors);
        setSubmitError("");
        if (Object.keys(validationErrors).length > 0) return;

        setIsSubmitting(true);

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });

            const result: { success: boolean; message: string } = await response.json();

            if (!response.ok || !result.success) throw new Error(result.message || "Unable to send your message.");

            toast.success(result.message);
            setFormData(initialForm);
            setErrors({});
        } catch (error) {
            const message = error instanceof Error ? error.message : "Unable to send your message.";
            setSubmitError(message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} noValidate>
            <fieldset disabled={isSubmitting} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="contact-name">Full Name</Label>
                        <Input id="contact-name" autoComplete="name" placeholder="Your full name" maxLength={80} value={formData.name} onChange={event => updateField("name", event.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "contact-name-error" : undefined} />
                        {errors.name && <p id="contact-name-error" className="text-xs text-destructive">{errors.name}</p>}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="contact-email">Email Address</Label>
                        <Input id="contact-email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} value={formData.email} onChange={event => updateField("email", event.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "contact-email-error" : undefined} />
                        {errors.email && <p id="contact-email-error" className="text-xs text-destructive">{errors.email}</p>}
                    </div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="contact-subject">Subject</Label>
                    <Input id="contact-subject" placeholder="How can we help?" maxLength={120} value={formData.subject} onChange={event => updateField("subject", event.target.value)} aria-invalid={!!errors.subject} aria-describedby={errors.subject ? "contact-subject-error" : undefined} />
                    {errors.subject && <p id="contact-subject-error" className="text-xs text-destructive">{errors.subject}</p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="contact-message">Message</Label>
                    <Textarea id="contact-message" placeholder="Write your message here..." rows={5} maxLength={2000} value={formData.message} onChange={event => updateField("message", event.target.value)} aria-invalid={!!errors.message} aria-describedby={errors.message ? "contact-message-error" : undefined} className="min-h-32 resize-y" />
                    <div className="flex items-start justify-between gap-2">
                        {errors.message && <p id="contact-message-error" className="text-xs text-destructive">{errors.message}</p>}
                        <p className="ml-auto text-xs text-muted-foreground">{formData.message.length}/2000</p>
                    </div>
                </div>
                {submitError && <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{submitError}</p>}
                <Button type="submit" size="lg" className="w-full sm:w-auto">
                    {isSubmitting ? <LoaderCircle className="size-4 animate-spin" /> : <Send className="size-4" />}
                    {isSubmitting ? "Sending Message..." : "Send Message"}
                </Button>
            </fieldset>
        </form>
    );
}
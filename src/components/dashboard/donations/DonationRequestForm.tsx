"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { CheckCircle2, Droplets, HeartPulse, Hospital, LoaderCircle, Plus, RotateCcw, UserRound } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { NativeSelect, NativeSelectOption } from "../../ui/native-select";
import DonationFormSection from "./DonationFormSection";
import { BLOOD_GROUPS } from "../../../types/user";
import { districts, getUpazilasByDistrict } from "../../../lib/locations";
import { getBangladeshDate } from "../../../lib/donation-date";
import { validateDonationRequest } from "../../../lib/donation-validation";
import { createDonationRequest, updateDonationRequest } from "../../../lib/api/donation";
import type { AuthUser } from "../../../types/auth";
import type { DonationRequest, DonationRequestFormData, DonationRequestFormErrors } from "../../../types/donation";

interface DonationRequestFormProps {
    user: AuthUser;
    request?: DonationRequest;
}

const initialFormData: DonationRequestFormData = {
    recipientName: "",
    recipientDistrict: "",
    recipientUpazila: "",
    hospitalName: "",
    fullAddress: "",
    bloodGroup: "",
    donationDate: "",
    donationTime: "",
    requestMessage: ""
};

const getInitialFormData = (request?: DonationRequest): DonationRequestFormData => request ? {
    recipientName: request.recipientName,
    recipientDistrict: request.recipientDistrict,
    recipientUpazila: request.recipientUpazila,
    hospitalName: request.hospitalName,
    fullAddress: request.fullAddress,
    bloodGroup: request.bloodGroup,
    donationDate: request.donationDate,
    donationTime: request.donationTime,
    requestMessage: request.requestMessage
} : initialFormData;

export default function DonationRequestForm({ user, request }: DonationRequestFormProps) {
    const router = useRouter();
    const isEditing = !!request;
    const returnPath = user.role === "admin" ? "/dashboard/all-blood-donation-request" : "/dashboard/my-donation-requests";
    const [formData, setFormData] = useState<DonationRequestFormData>(() => getInitialFormData(request));
    const [errors, setErrors] = useState<DonationRequestFormErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState("");
    const [isSuccess, setIsSuccess] = useState(false);
    const [minimumDate] = useState(getBangladeshDate);
    const upazilas = getUpazilasByDistrict(formData.recipientDistrict);

    const updateField = <K extends keyof DonationRequestFormData>(field: K, value: DonationRequestFormData[K]) => {
        setFormData(previous => field === "recipientDistrict" ? { ...previous, recipientDistrict: value, recipientUpazila: "" } : { ...previous, [field]: value });
        setErrors(previous => ({ ...previous, [field]: undefined, ...(field === "recipientDistrict" ? { recipientUpazila: undefined } : {}), ...(field === "donationDate" ? { donationTime: undefined } : {}) }));
        setSubmitError("");
        setIsSuccess(false);
    };

    const resetForm = () => {
        setFormData(getInitialFormData(request));
        setErrors({});
        setSubmitError("");
        setIsSuccess(false);
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (isSubmitting) return;
        const validationErrors = validateDonationRequest(formData);
        setErrors(validationErrors);
        setSubmitError("");
        setIsSuccess(false);
        if (Object.keys(validationErrors).length > 0 || !formData.bloodGroup) return;
        setIsSubmitting(true);
        try {
            const input = {
                ...formData,
                bloodGroup: formData.bloodGroup,
                recipientName: formData.recipientName.trim(),
                hospitalName: formData.hospitalName.trim(),
                fullAddress: formData.fullAddress.trim(),
                requestMessage: formData.requestMessage.trim()
            };
            if (request) {
                await updateDonationRequest(request.id, input);
                toast.success("Donation request updated successfully.");
                router.replace(returnPath);
                router.refresh();
            } else {
                await createDonationRequest(input);
                setFormData(initialFormData);
                setErrors({});
                setIsSuccess(true);
                toast.success("Donation request created successfully.");
            }
        } catch (error) {
            setSubmitError(error instanceof Error ? error.message : "Unable to save donation request.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {isSuccess && (
                <div role="status" className="flex items-start gap-3 rounded-xl border border-success/20 bg-success/5 p-4 text-success">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0" />
                    <div>
                        <p className="font-medium">Donation request created successfully.</p>
                        <p className="mt-1 text-sm">Your request has been submitted with pending status.</p>
                    </div>
                </div>
            )}
            <fieldset disabled={isSubmitting} className="min-w-0 space-y-6">
                <DonationFormSection title="Requester Information" description={isEditing ? "Original requester information cannot be modified." : "Automatically retrieved from your account."} icon={UserRound}>
                    <div className="grid gap-5 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="requester-name">Requester Name</Label>
                            <Input id="requester-name" value={request?.requesterName ?? user.name} readOnly className="bg-muted" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="requester-email">Requester Email</Label>
                            <Input id="requester-email" type="email" value={request ? request.requesterEmail ?? "" : user.email} readOnly className="bg-muted" />
                        </div>
                    </div>
                </DonationFormSection>
                <DonationFormSection title="Recipient Information" description="Provide the details of the person who needs blood." icon={HeartPulse}>
                    <div className="grid gap-5 sm:grid-cols-2">
                        <div className="space-y-2 sm:col-span-2">
                            <Label htmlFor="recipient-name">Recipient Name *</Label>
                            <Input id="recipient-name" value={formData.recipientName} maxLength={80} placeholder="Enter recipient's full name" onChange={event => updateField("recipientName", event.target.value)} aria-invalid={!!errors.recipientName} />
                            {errors.recipientName && <p className="text-xs text-destructive">{errors.recipientName}</p>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="recipient-district">Recipient District *</Label>
                            <NativeSelect id="recipient-district" className="w-full" value={formData.recipientDistrict} onChange={event => updateField("recipientDistrict", event.target.value)} aria-invalid={!!errors.recipientDistrict}>
                                <NativeSelectOption value="">Select district</NativeSelectOption>
                                {districts.map(district => <NativeSelectOption key={district.id} value={district.id}>{district.name}</NativeSelectOption>)}
                            </NativeSelect>
                            {errors.recipientDistrict && <p className="text-xs text-destructive">{errors.recipientDistrict}</p>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="recipient-upazila">Recipient Upazila *</Label>
                            <NativeSelect id="recipient-upazila" className="w-full" disabled={!formData.recipientDistrict} value={formData.recipientUpazila} onChange={event => updateField("recipientUpazila", event.target.value)} aria-invalid={!!errors.recipientUpazila}>
                                <NativeSelectOption value="">Select upazila</NativeSelectOption>
                                {upazilas.map(upazila => <NativeSelectOption key={upazila.id} value={upazila.id}>{upazila.name}</NativeSelectOption>)}
                            </NativeSelect>
                            {errors.recipientUpazila && <p className="text-xs text-destructive">{errors.recipientUpazila}</p>}
                        </div>
                    </div>
                </DonationFormSection>
                <DonationFormSection title="Hospital Information" description="Specify where the donation is required." icon={Hospital}>
                    <div className="space-y-5">
                        <div className="space-y-2">
                            <Label htmlFor="hospital-name">Hospital Name *</Label>
                            <Input id="hospital-name" value={formData.hospitalName} maxLength={150} placeholder="Enter hospital name" onChange={event => updateField("hospitalName", event.target.value)} aria-invalid={!!errors.hospitalName} />
                            {errors.hospitalName && <p className="text-xs text-destructive">{errors.hospitalName}</p>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="full-address">Full Address *</Label>
                            <Textarea id="full-address" value={formData.fullAddress} maxLength={300} rows={3} placeholder="Hospital address, ward or relevant location details" onChange={event => updateField("fullAddress", event.target.value)} aria-invalid={!!errors.fullAddress} />
                            {errors.fullAddress && <p className="text-xs text-destructive">{errors.fullAddress}</p>}
                        </div>
                    </div>
                </DonationFormSection>
                <DonationFormSection title="Donation Details" description="Select the required blood group and donation schedule." icon={Droplets}>
                    <div className="space-y-6">
                        <fieldset className="space-y-3">
                            <legend className="text-sm font-medium">Required Blood Group *</legend>
                            <div className="grid grid-cols-4 gap-2 lg:grid-cols-8">
                                {BLOOD_GROUPS.map(group => (
                                    <label key={group} className="cursor-pointer">
                                        <input type="radio" name="bloodGroup" value={group} checked={formData.bloodGroup === group} onChange={() => updateField("bloodGroup", group)} className="peer sr-only" />
                                        <span className="flex h-12 items-center justify-center rounded-lg border bg-background text-sm font-semibold transition-colors hover:border-primary peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring">{group}</span>
                                    </label>
                                ))}
                            </div>
                            {errors.bloodGroup && <p className="text-xs text-destructive">{errors.bloodGroup}</p>}
                        </fieldset>
                        <div className="grid gap-5 sm:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="donation-date">Donation Date *</Label>
                                <Input id="donation-date" type="date" min={minimumDate} value={formData.donationDate} onChange={event => updateField("donationDate", event.target.value)} aria-invalid={!!errors.donationDate} />
                                {errors.donationDate && <p className="text-xs text-destructive">{errors.donationDate}</p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="donation-time">Donation Time *</Label>
                                <Input id="donation-time" type="time" value={formData.donationTime} onChange={event => updateField("donationTime", event.target.value)} aria-invalid={!!errors.donationTime} />
                                {errors.donationTime && <p className="text-xs text-destructive">{errors.donationTime}</p>}
                            </div>
                        </div>
                        <p className="text-xs text-muted-foreground">All donation schedules use Bangladesh Standard Time (UTC+6).</p>
                        <div className="space-y-2">
                            <Label htmlFor="request-message">Request Message *</Label>
                            <Textarea id="request-message" value={formData.requestMessage} maxLength={1000} rows={5} placeholder="Explain why the blood donation is needed. Avoid including unnecessary sensitive medical information." onChange={event => updateField("requestMessage", event.target.value)} aria-invalid={!!errors.requestMessage} />
                            <div className="flex justify-between gap-3">
                                <p className="text-xs text-destructive">{errors.requestMessage}</p>
                                <span className="shrink-0 text-xs text-muted-foreground">{formData.requestMessage.length}/1000</span>
                            </div>
                        </div>
                    </div>
                </DonationFormSection>
            </fieldset>
            {submitError && <p role="alert" className="rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-sm text-destructive">{submitError}</p>}
            <div className="flex flex-col gap-4 rounded-2xl border bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-muted-foreground">{isEditing ? "Only pending donation requests can be edited." : "New requests are automatically assigned pending status."}</p>
                <div className="flex flex-col-reverse gap-3 sm:flex-row">
                    {isEditing && <Button type="button" variant="outline" disabled={isSubmitting} onClick={() => router.push(returnPath)}>Cancel</Button>}
                    <Button type="button" variant="outline" disabled={isSubmitting} onClick={resetForm}><RotateCcw className="size-4" /> Reset</Button>
                    <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? <LoaderCircle className="size-4 animate-spin" /> : isEditing ? <CheckCircle2 className="size-4" /> : <Plus className="size-4" />}
                        {isSubmitting ? "Saving..." : isEditing ? "Save Changes" : "Create Request"}
                    </Button>
                </div>
            </div>
        </form>
    );
}
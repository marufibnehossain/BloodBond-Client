import type { FormEvent } from "react";
import { LockKeyhole, LoaderCircle, Save, X } from "lucide-react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { NativeSelect, NativeSelectOption } from "../../ui/native-select";
import { BLOOD_GROUPS } from "../../../types/user";
import { districts, getUpazilasByDistrict } from "../../../lib/locations";
import type { BloodGroup } from "../../../types/user";
import type { UserProfile, ProfileInput, ProfileFormErrors } from "../../../types/profile";

interface ProfileFormProps {
    profile: UserProfile;
    formData: ProfileInput;
    errors: ProfileFormErrors;
    isEditing: boolean;
    isSaving: boolean;
    isProcessingAvatar: boolean;
    onChange: <K extends keyof ProfileInput>(field: K, value: ProfileInput[K]) => void;
    onSubmit: (event: FormEvent<HTMLFormElement>) => void;
    onCancel: () => void;
}

export default function ProfileForm({ profile, formData, errors, isEditing, isSaving, isProcessingAvatar, onChange, onSubmit, onCancel }: ProfileFormProps) {
    const upazilas = getUpazilasByDistrict(formData.district);

    return (
        <section className="rounded-2xl border bg-card p-5 sm:p-8">
            <h2 className="text-lg font-semibold">Personal information</h2>
            <p className="mt-1 text-sm text-muted-foreground">Keep your personal details and donation information up to date.</p>
            <form onSubmit={onSubmit} noValidate className="mt-6">
                <fieldset disabled={!isEditing || isSaving} className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="profile-name">Full Name</Label>
                        <Input id="profile-name" value={formData.name} maxLength={80} onChange={event => onChange("name", event.target.value)} aria-invalid={!!errors.name} />
                        {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="profile-email">Email Address <LockKeyhole className="size-3 text-muted-foreground" /></Label>
                        <Input id="profile-email" type="email" value={profile.email} disabled />
                        <p className="text-xs text-muted-foreground">Your email address cannot be changed.</p>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="profile-blood-group">Blood Group</Label>
                        <NativeSelect id="profile-blood-group" className="w-full" value={formData.bloodGroup} onChange={event => onChange("bloodGroup", event.target.value as BloodGroup)} aria-invalid={!!errors.bloodGroup}>
                            {BLOOD_GROUPS.map(group => <NativeSelectOption key={group} value={group}>{group}</NativeSelectOption>)}
                        </NativeSelect>
                        {errors.bloodGroup && <p className="text-xs text-destructive">{errors.bloodGroup}</p>}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="profile-role">Account Role <LockKeyhole className="size-3 text-muted-foreground" /></Label>
                        <Input id="profile-role" value={profile.role} disabled className="capitalize" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="profile-district">District</Label>
                        <NativeSelect id="profile-district" className="w-full" value={formData.district} onChange={event => onChange("district", event.target.value)} aria-invalid={!!errors.district}>
                            <NativeSelectOption value="">Select district</NativeSelectOption>
                            {districts.map(district => <NativeSelectOption key={district.id} value={district.id}>{district.name}</NativeSelectOption>)}
                        </NativeSelect>
                        {errors.district && <p className="text-xs text-destructive">{errors.district}</p>}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="profile-upazila">Upazila</Label>
                        <NativeSelect id="profile-upazila" className="w-full" disabled={!formData.district} value={formData.upazila} onChange={event => onChange("upazila", event.target.value)} aria-invalid={!!errors.upazila}>
                            <NativeSelectOption value="">Select upazila</NativeSelectOption>
                            {upazilas.map(upazila => <NativeSelectOption key={upazila.id} value={upazila.id}>{upazila.name}</NativeSelectOption>)}
                        </NativeSelect>
                        {errors.upazila && <p className="text-xs text-destructive">{errors.upazila}</p>}
                    </div>
                </fieldset>
                {isEditing && (
                    <div className="mt-6 flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-end">
                        <Button type="button" variant="outline" disabled={isSaving} onClick={onCancel}>
                            <X className="size-4" />
                            Cancel
                        </Button>
                        <Button type="submit" disabled={isSaving || isProcessingAvatar}>
                            {isSaving ? <LoaderCircle className="size-4 animate-spin" /> : <Save className="size-4" />}
                            {isSaving ? "Saving Changes..." : "Save Changes"}
                        </Button>
                    </div>
                )}
            </form>
        </section>
    );
}
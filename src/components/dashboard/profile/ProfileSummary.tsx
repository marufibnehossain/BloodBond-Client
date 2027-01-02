import { CalendarDays, Droplet, MapPin } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "../../ui/avatar";
import { Badge } from "../../ui/badge";
import { getDistrictName, getUpazilaName } from "../../../lib/locations";
import type { UserProfile } from "../../../types/profile";

interface ProfileSummaryProps {
    profile: UserProfile;
}

export default function ProfileSummary({ profile }: ProfileSummaryProps) {
    const initials = profile.name.trim().split(/\s+/).slice(0, 2).map(name => name.charAt(0).toUpperCase()).join("");
    const joinedDate = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Dhaka" }).format(new Date(profile.createdAt));

    return (
        <section className="overflow-hidden rounded-2xl border bg-card">
            <div className="h-24 bg-linear-to-r from-primary/20 via-accent to-primary/5 sm:h-28" />
            <div className="px-5 pb-6 sm:px-8">
                <div className="relative -mt-10 flex flex-col gap-4 sm:-mt-12 sm:flex-row sm:items-end">
                    <Avatar className="size-24 shrink-0 border-4 border-background shadow-sm">
                        <AvatarImage src={profile.image} alt={profile.name} />
                        <AvatarFallback className="bg-accent text-2xl font-semibold text-primary">{initials || "U"}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1 space-y-1">
                        <h2 className="break-words text-2xl font-bold">{profile.name}</h2>
                        <p className="break-all text-sm text-muted-foreground">{profile.email}</p>
                        <div className="flex flex-wrap gap-2 pt-1">
                            <Badge variant="secondary" className="capitalize">{profile.role}</Badge>
                            <Badge variant="outline" className={profile.status === "active" ? "border-success/20 bg-success/10 text-success" : "border-destructive/20 bg-destructive/10 text-destructive"}>
                                {profile.status === "active" ? "Active" : "Blocked"}
                            </Badge>
                        </div>
                    </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 border-t pt-5 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <Droplet className="size-4 text-primary" />
                        {profile.bloodGroup}
                    </div>
                    <div className="flex items-center gap-2">
                        <MapPin className="size-4 text-primary" />
                        {getUpazilaName(profile.upazila)}, {getDistrictName(profile.district)}
                    </div>
                    <div className="flex items-center gap-2">
                        <CalendarDays className="size-4 text-primary" />
                        Joined {joinedDate}
                    </div>
                </div>
            </div>
        </section>
    );
}
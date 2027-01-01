import { MapPin, HeartHandshake, Droplets } from "lucide-react";

const features = [
    { icon: MapPin, title: "Location-based search", description: "Find donors by district and upazila" },
    { icon: HeartHandshake, title: "Community driven", description: "Connecting people through voluntary donation" },
    { icon: Droplets, title: "All blood groups", description: "Supporting all eight major blood groups" }
];

export default function TrustStrip() {
    return (
        <section aria-label="Platform highlights" className="border-y bg-muted">
            <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 md:grid-cols-3 lg:px-8">
                {features.map(({ icon: Icon, title, description }) => (
                    <div key={title} className="flex items-center gap-4">
                        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border bg-background text-primary">
                            <Icon className="size-6" />
                        </div>
                        <div>
                            <h2 className="text-sm font-semibold">{title}</h2>
                            <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">{description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
import type { Metadata } from "next";
import { Search } from "lucide-react";

export const metadata: Metadata = {
    title: "Find Donors",
    description: "Find blood donors by blood group and location through BloodBond."
};

export default function SearchPage() {
    return (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl space-y-4 text-center">
                <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-accent text-primary">
                    <Search className="size-8" />
                </div>
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Find Blood Donors</h1>
                <p className="text-muted-foreground">Find potential blood donors by blood group, district and upazila.</p>
            </div>
        </section>
    );
}
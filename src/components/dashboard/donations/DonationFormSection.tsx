import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

interface DonationFormSectionProps {
    title: string;
    description?: string;
    icon: LucideIcon;
    children: ReactNode;
}

export default function DonationFormSection({ title, description, icon: Icon, children }: DonationFormSectionProps) {
    return (
        <section className="rounded-2xl border bg-card p-5 sm:p-6">
            <div className="mb-6 flex items-start gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                    <Icon className="size-5" />
                </div>
                <div>
                    <h2 className="text-lg font-semibold">{title}</h2>
                    {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
                </div>
            </div>
            {children}
        </section>
    );
}
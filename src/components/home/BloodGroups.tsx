import Link from "next/link";
import { Droplet, ArrowRight } from "lucide-react";
import { Button } from "../ui/button";
import { BLOOD_GROUPS } from "../../types/user";

export default function BloodGroups() {
    return (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="mx-auto mb-10 max-w-2xl space-y-3 text-center">
                <p className="text-sm font-semibold tracking-wider text-primary uppercase">Blood groups</p>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Every blood group matters.</h2>
                <p className="leading-relaxed text-muted-foreground">Find potential donors across all eight major blood groups. Every eligible donor has a role to play.</p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-8">
                {BLOOD_GROUPS.map(group => (
                    <article key={group} className="flex flex-col items-center gap-3 rounded-xl border bg-card px-3 py-6 transition-colors hover:border-primary/40 hover:bg-accent/30">
                        <div className="flex size-12 items-center justify-center rounded-full bg-accent text-primary">
                            <Droplet className="size-6" />
                        </div>
                        <h3 className="text-xl font-bold">{group}</h3>
                    </article>
                ))}
            </div>
            <div className="mt-8 text-center">
                <Button nativeButton={false} variant="outline" render={<Link href="/search" />}>
                    Search Blood Donors
                    <ArrowRight className="size-4" />
                </Button>
            </div>
        </section>
    );
}
import Link from "next/link";
import { ArrowRight, HeartHandshake } from "lucide-react";
import { Button } from "../ui/button";

export default function CommunityCTA() {
    return (
        <section className="px-4 sm:px-6 lg:px-8">
            <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-primary px-6 py-12 text-primary-foreground sm:px-12 lg:px-16 lg:py-16">
                <HeartHandshake aria-hidden="true" className="pointer-events-none absolute -right-12 -bottom-16 size-72 opacity-10" />
                <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
                    <div className="max-w-2xl space-y-4">
                        <p className="text-sm font-semibold tracking-wider uppercase opacity-80">Join our community</p>
                        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Be someone&apos;s reason to hope.</h2>
                        <p className="leading-relaxed opacity-90">Become part of a community that believes in helping others. Your decision to donate could make a meaningful difference in someone&apos;s life.</p>
                    </div>
                    <Button nativeButton={false} size="lg" variant="secondary" className="h-12 shrink-0 px-6 text-primary" render={<Link href="/sign-up" />}>
                        Join BloodBond
                        <ArrowRight className="size-4" />
                    </Button>
                </div>
            </div>
        </section>
    );
}
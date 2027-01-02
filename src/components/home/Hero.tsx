import Image from "next/image";
import Link from "next/link";
import { ArrowRight, HeartPulse, Search, Droplets } from "lucide-react";
import { Button } from "../ui/button";

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-linear-to-br from-background via-background to-accent/50">
            <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
                <div className="space-y-7">
                    <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-accent px-4 py-2 text-xs font-semibold text-primary sm:text-sm">
                        <HeartPulse className="size-4" />
                        Every drop makes a difference
                    </div>
                    <h1 className="text-4xl leading-[1.15] font-bold tracking-tight sm:text-5xl lg:text-6xl">
                        Your blood.
                        <span className="block text-primary">Someone&apos;s tomorrow.</span>
                    </h1>
                    <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">BloodBond connects people in need with a community of willing blood donors. Find potential donors near you, request blood and become part of something that saves lives.</p>
                    <div className="flex flex-col gap-3 sm:flex-row">
                        <Button nativeButton={false} size="lg" className="h-12 px-6" render={<Link href="/sign-up" />}>
                            Join as Donor
                            <ArrowRight className="size-4" />
                        </Button>
                        <Button nativeButton={false} variant="outline" size="lg" className="h-12 bg-background px-6" render={<Link href="/search" />}>
                            <Search className="size-4" />
                            Find Donors
                        </Button>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Droplets className="size-5 shrink-0 text-primary" />
                        Connecting donors. Saving lives.
                    </div>
                </div>
                <div className="relative pb-6 sm:pr-6">
                    <div className="absolute inset-4 rounded-3xl bg-primary/10 sm:translate-x-3 sm:translate-y-3" />
                    <div className="relative aspect-5/4 overflow-hidden rounded-3xl border bg-muted shadow-sm">
                        <Image src="/images/hero-donation.webp" alt="A voluntary blood donor receiving care from a healthcare professional" fill preload sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" />
                    </div>
                    <div className="absolute bottom-0 left-3 flex max-w-[calc(100%-1.5rem)] items-center gap-3 rounded-xl border bg-background p-4 shadow-lg sm:left-6">
                        <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
                            <HeartPulse className="size-6" />
                        </div>
                        <div>
                            <p className="text-sm font-semibold">Give blood. Give hope.</p>
                            <p className="text-xs text-muted-foreground">Be part of the difference.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "../ui/button";
import { DONATION_BENEFITS } from "../../constants/home";

export default function WhyDonate() {
    return (
        <section className="bg-muted">
            <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
                <div className="relative aspect-5/4 overflow-hidden rounded-2xl border bg-background">
                    <Image src="/images/why-donate.webp" alt="A healthcare professional supporting a voluntary blood donor" fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" />
                </div>
                <div className="space-y-6">
                    <p className="text-sm font-semibold tracking-wider text-primary uppercase">Why donate blood?</p>
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Small act. <span className="text-primary">Lifesaving impact.</span></h2>
                    <p className="leading-relaxed text-muted-foreground">Blood donation is a meaningful way to support patients, healthcare facilities and communities. Your willingness to help can make a real difference.</p>
                    <div className="space-y-5">
                        {DONATION_BENEFITS.map(({ icon: Icon, title, description }) => (
                            <div key={title} className="flex items-start gap-4">
                                <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                                    <Icon className="size-5" />
                                </div>
                                <div>
                                    <h3 className="font-semibold">{title}</h3>
                                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <Button nativeButton={false} render={<Link href="/sign-up" />}>
                        Become a Donor
                        <ArrowRight className="size-4" />
                    </Button>
                    <p className="text-xs leading-relaxed text-muted-foreground">Donation eligibility must be confirmed by a qualified healthcare professional before donating.</p>
                </div>
            </div>
        </section>
    );
}
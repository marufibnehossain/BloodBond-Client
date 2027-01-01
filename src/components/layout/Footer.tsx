import Link from "next/link";
import { HeartHandshake } from "lucide-react";
import Logo from "../shared/Logo";

const quickLinks = [
    { label: "Home", href: "/" },
    { label: "Find Donors", href: "/search" },
    { label: "Donation Requests", href: "/donation-requests" }
];

const involvementLinks = [
    { label: "Become a Donor", href: "/sign-up" },
    { label: "Support BloodBond", href: "/funding" },
    { label: "Contact Us", href: "/#contact" }
];

export default function Footer() {
    return (
        <footer className="border-t bg-muted">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:py-16">
                    <div className="space-y-4">
                        <Logo />
                        <p className="text-sm font-medium">Connecting donors. Saving lives.</p>
                        <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">Making voluntary blood donation more accessible by connecting people in need with a community of willing donors.</p>
                    </div>
                    <div>
                        <h2 className="mb-4 text-sm font-semibold">Quick Links</h2>
                        <ul className="space-y-3">
                            {quickLinks.map(link => (
                                <li key={link.href}><Link href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-primary">{link.label}</Link></li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h2 className="mb-4 text-sm font-semibold">Get Involved</h2>
                        <ul className="space-y-3">
                            {involvementLinks.map(link => (
                                <li key={link.href}><Link href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-primary">{link.label}</Link></li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h2 className="mb-4 text-sm font-semibold">Our Mission</h2>
                        <div className="flex items-start gap-3">
                            <HeartHandshake className="mt-0.5 size-6 shrink-0 text-primary" />
                            <p className="text-sm leading-relaxed text-muted-foreground">Building a community where every donation makes a difference and every life matters.</p>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col gap-2 border-t py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
                    <p>© {new Date().getFullYear()} BloodBond. All rights reserved.</p>
                    <p>Built for a healthier, more connected community.</p>
                </div>
            </div>
        </footer>
    );
}
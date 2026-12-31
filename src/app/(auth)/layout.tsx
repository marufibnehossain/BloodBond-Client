import Image from "next/image";
import { HeartHandshake, ShieldCheck, UsersRound } from "lucide-react";
import type { ReactNode } from "react";
import Logo from "../../components/shared/Logo";

export default function AuthLayout({ children }: { children: ReactNode }) {
    return (
        <main className="min-h-screen bg-background lg:grid lg:grid-cols-[42%_58%]">
            <aside className="relative hidden min-h-screen overflow-hidden bg-primary lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-end">
                <Image src="/images/auth-cover.webp" alt="Volunteer donating blood at a healthcare center" fill sizes="42vw" className="object-cover" preload />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/65 to-slate-950/10" />
                <div className="relative z-10 space-y-6 p-10 xl:p-14">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-sm">
                        <HeartHandshake className="size-4" />
                        Connecting donors. Saving lives.
                    </div>
                    <h2 className="max-w-lg text-4xl font-bold leading-tight text-white xl:text-5xl">Your blood. Someone&apos;s tomorrow.</h2>
                    <p className="max-w-md leading-relaxed text-white/80">Become part of a community committed to making blood donation more accessible across Bangladesh.</p>
                    <div className="flex flex-wrap gap-5 border-t border-white/20 pt-6 text-sm text-white/90">
                        <span className="flex items-center gap-2"><UsersRound className="size-5" /> Community driven</span>
                        <span className="flex items-center gap-2"><ShieldCheck className="size-5" /> Secure accounts</span>
                    </div>
                </div>
            </aside>
            <section className="flex min-h-screen flex-col px-5 py-8 sm:px-10 lg:px-12 xl:px-20">
                <div className="mx-auto flex w-full max-w-xl flex-1 flex-col">
                    <header className="mb-8">
                        <Logo />
                    </header>
                    <div className="flex flex-1 flex-col justify-center py-4">
                        {children}
                    </div>
                    <footer className="mt-8 border-t pt-5 text-center text-xs text-muted-foreground">
                        &copy; {new Date().getFullYear()} BloodBond. All rights reserved.
                    </footer>
                </div>
            </section>
        </main>
    );
}
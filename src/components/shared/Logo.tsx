import Link from "next/link";
import { Droplets } from "lucide-react";
import { cn } from "@/lib/utils";

interface LogoProps {
    className?: string;
}

export default function Logo({ className }: LogoProps) {
    return (
        <Link href="/" aria-label="BloodBond homepage" className={cn("inline-flex items-center gap-2", className)}>
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Droplets className="size-6" />
            </span>
            <span className="font-heading text-xl font-bold tracking-tight text-foreground">Blood<span className="text-primary">Bond</span></span>
        </Link>
    );
}
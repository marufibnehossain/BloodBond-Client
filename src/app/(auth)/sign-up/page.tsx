import type { Metadata } from "next";
import RegisterForm from "../../../components/auth/RegisterForm";

export const metadata: Metadata = {
    title: "Become a Donor",
    description: "Join BloodBond and become part of a blood donation community across Bangladesh."
};

export default function SignUpPage() {
    return (
        <div className="space-y-7">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Become a donor</h1>
                <p className="leading-relaxed text-muted-foreground">Create your BloodBond account and help make a difference in someone&apos;s life.</p>
            </div>
            <RegisterForm />
        </div>
    );
}
import type { Metadata } from "next";
import LoginForm from "../../../components/auth/LoginForm";

export const metadata: Metadata = {
    title: "Sign In",
    description: "Sign in to your BloodBond account and continue making a difference."
};

export default function SignInPage() {
    return (
        <div className="space-y-7">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Welcome back</h1>
                <p className="leading-relaxed text-muted-foreground">Sign in to your BloodBond account and continue making a difference.</p>
            </div>
            <LoginForm />
        </div>
    );
}
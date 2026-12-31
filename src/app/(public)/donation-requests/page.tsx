import Link from "next/link";
import Logo from "../../../components/shared/Logo";
import { Button } from "../../../components/ui/button";

export default function DonationRequestsPage() {
    return (
        <main className="mx-auto min-h-screen max-w-5xl space-y-8 px-5 py-10">
            <Logo />
            <div className="space-y-3">
                <h1 className="text-3xl font-bold">Blood donation requests</h1>
                <p className="text-muted-foreground">Public donation request listing.</p>
                <Button render={<Link href="/" />}>Back to home</Button>
            </div>
        </main>
    );
}
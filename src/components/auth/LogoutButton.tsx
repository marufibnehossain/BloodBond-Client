"use client";

import { useState, type ComponentProps } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle, LogOut } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { authClient } from "../../lib/auth-client";

type LogoutButtonProps = Pick<ComponentProps<typeof Button>, "className" | "variant" | "size">;

export default function LogoutButton({ className, variant = "outline", size = "default" }: LogoutButtonProps) {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleLogout = async () => {
        if (isSubmitting) return;
        setIsSubmitting(true);

        try {
            const { error } = await authClient.signOut();
            if (error) throw new Error(error.message || "Unable to sign out.");
            toast.success("You have been signed out successfully.");
            router.replace("/sign-in");
            router.refresh();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Logout failed. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Button type="button" variant={variant} size={size} className={className} onClick={handleLogout} disabled={isSubmitting}>
            {isSubmitting ? <LoaderCircle className="size-4 animate-spin" /> : <LogOut className="size-4" />}
            {isSubmitting ? "Signing out..." : "Logout"}
        </Button>
    );
}
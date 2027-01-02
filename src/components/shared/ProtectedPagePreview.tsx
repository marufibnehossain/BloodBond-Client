import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import LogoutButton from "../auth/LogoutButton";
import type { AuthUser } from "../../types/auth";

interface ProtectedPagePreviewProps {
    title: string;
    user: AuthUser;
}

export default function ProtectedPagePreview({ title, user }: ProtectedPagePreviewProps) {
    return (
        <main className="flex min-h-screen items-center justify-center bg-muted px-5 py-10">
            <Card className="w-full max-w-lg">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><ShieldCheck className="size-5 text-success" /> {title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-5">
                    <p className="text-sm text-muted-foreground">Protected route access granted.</p>
                    <div className="space-y-3 rounded-lg border p-4">
                        <p className="font-semibold">{user.name}</p>
                        <p className="break-all text-sm text-muted-foreground">{user.email}</p>
                        <div className="flex flex-wrap gap-2">
                            <Badge variant="secondary" className="capitalize">{user.role}</Badge>
                            <Badge variant="outline" className="capitalize">{user.status}</Badge>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <Button nativeButton={false} variant="outline" render={<Link href="/dashboard" />}>Dashboard</Button>
                        <Button nativeButton={false} variant="outline" render={<Link href="/" />}>Home</Button>
                        <LogoutButton />
                    </div>
                </CardContent>
            </Card>
        </main>
    );
}
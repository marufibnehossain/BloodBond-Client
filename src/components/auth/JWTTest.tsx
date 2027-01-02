"use client";

import { useState } from "react";
import Link from "next/link";
import { LoaderCircle, ShieldCheck } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import LogoutButton from "./LogoutButton";
import useAuth from "../../hooks/useAuth";
import { apiRequest } from "../../lib/api/client";

interface JWTTestData {
    userId: string;
    issuer: string;
    audience: string | string[];
    issuedAt: number;
    expiresAt: number;
}

export default function JWTTest() {
    const { user, isPending, isAuthenticated, error: sessionError } = useAuth();
    const [result, setResult] = useState<JWTTestData | null>(null);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleTest = async () => {
        setIsLoading(true);
        setError("");
        setResult(null);

        try {
            const data = await apiRequest<JWTTestData>("/auth-test", {}, true);
            setResult(data);
        } catch (error) {
            setError(error instanceof Error ? error.message : "JWT verification failed.");
        } finally {
            setIsLoading(false);
        }
    };

    if (isPending) return <p className="text-sm text-muted-foreground">Checking session...</p>;
    if (sessionError) return <p className="text-sm text-destructive">Unable to retrieve authentication session.</p>;
    if (!isAuthenticated || !user) return <Button nativeButton={false} render={<Link href="/sign-in" />}>Sign in to test JWT</Button>;

    return (
        <Card className="w-full max-w-lg">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <ShieldCheck className="size-5 text-primary" />
                    JWT verification test
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">Authenticated as {user.name}</p>
                <Button type="button" className="w-full" onClick={handleTest} disabled={isLoading}>
                    {isLoading && <LoaderCircle className="size-4 animate-spin" />}
                    {isLoading ? "Verifying token..." : "Test protected API"}
                </Button>
                {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
                {result && (
                    <div className="space-y-2 rounded-lg border bg-muted p-4 text-sm">
                        <p className="font-semibold text-success">JWT verification successful</p>
                        <p className="break-all">User ID: {result.userId}</p>
                        <p className="break-all">Issuer: {result.issuer}</p>
                        <p className="break-all">Audience: {Array.isArray(result.audience) ? result.audience.join(", ") : result.audience}</p>
                        <p>Token lifetime: {result.expiresAt - result.issuedAt} seconds</p>
                    </div>
                )}
                <LogoutButton className="w-full" />
            </CardContent>
        </Card>
    );
}
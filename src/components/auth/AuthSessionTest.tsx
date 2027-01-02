"use client";

import Link from "next/link";
import { LoaderCircle, UserRound } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import LogoutButton from "./LogoutButton";
import useAuth from "../../hooks/useAuth";
import { getDistrictName, getUpazilaName } from "../../lib/locations";

export default function AuthSessionTest() {
    const { user, isPending, isAuthenticated, error, refetch } = useAuth();

    if (isPending) {
        return (
            <Card className="w-full max-w-lg">
                <CardContent className="flex items-center gap-3 py-6">
                    <LoaderCircle className="size-5 animate-spin text-primary" />
                    <p className="text-sm text-muted-foreground">Checking authentication session...</p>
                </CardContent>
            </Card>
        );
    }
    if (error) {
        return (
            <Card className="w-full max-w-lg">
                <CardContent className="space-y-4 py-6">
                    <p className="text-sm text-destructive">Unable to retrieve authentication session.</p>
                    <Button type="button" variant="outline" onClick={() => void refetch()}>Retry</Button>
                </CardContent>
            </Card>
        );
    }
    if (!isAuthenticated || !user) {
        return (
            <Card className="w-full max-w-lg">
                <CardHeader>
                    <CardTitle>Guest session</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">You are not currently authenticated.</p>
                    <div className="flex flex-wrap gap-3">
                        <Button nativeButton={false} render={<Link href="/sign-in" />}>Sign in</Button>
                        <Button nativeButton={false} variant="outline" render={<Link href="/sign-up" />}>Register</Button>
                    </div>
                </CardContent>
            </Card>
        );
    }
    return (
        <Card className="w-full max-w-lg">
            <CardHeader>
                <CardTitle>Authenticated session</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
                <div className="flex items-center gap-4">
                    <Avatar className="size-16">
                        {user.image && <AvatarImage src={user.image} alt={user.name} className="object-cover" />}
                        <AvatarFallback><UserRound className="size-7" /></AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 space-y-1">
                        <h3 className="font-semibold">{user.name}</h3>
                        <p className="break-all text-sm text-muted-foreground">{user.email}</p>
                        <div className="flex flex-wrap gap-2">
                            <Badge variant="secondary" className="capitalize">{user.role}</Badge>
                            <Badge variant="outline" className="capitalize">{user.status}</Badge>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4 border-y py-4 text-sm">
                    <div>
                        <p className="text-muted-foreground">Blood group</p>
                        <p className="font-medium text-primary">{user.bloodGroup}</p>
                    </div>
                    <div>
                        <p className="text-muted-foreground">District</p>
                        <p className="font-medium">{getDistrictName(user.district)}</p>
                    </div>
                    <div>
                        <p className="text-muted-foreground">Upazila</p>
                        <p className="font-medium">{getUpazilaName(user.upazila)}</p>
                    </div>
                    <div>
                        <p className="text-muted-foreground">Email verified</p>
                        <p className="font-medium">{user.emailVerified ? "Yes" : "No"}</p>
                    </div>
                </div>
                <LogoutButton className="w-full" />
            </CardContent>
        </Card>
    );
}
"use client";

import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { Droplets } from "lucide-react";

export default function Home() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-background p-6">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <Droplets className="size-6 text-primary" />
                        <CardTitle className="text-2xl">BloodBond</CardTitle>
                    </div>
                    <CardDescription>Connecting donors. Saving lives.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Badge variant="secondary">Component Test</Badge>
                    <Separator />
                    <div className="space-y-2">
                        <Label htmlFor="email">Email address</Label>
                        <Input id="email" type="email" placeholder="Enter your email" />
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Button>Primary Button</Button>
                        <Button variant="outline">Outline Button</Button>
                    </div>
                    <Dialog>
                        <DialogTrigger render={<Button variant="secondary" />}>Open Dialog</DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Installation successful</DialogTitle>
                                <DialogDescription>BloodBond is running with Shadcn UI and Base UI.</DialogDescription>
                            </DialogHeader>
                        </DialogContent>
                    </Dialog>
                </CardContent>
            </Card>
        </main>
    );
}
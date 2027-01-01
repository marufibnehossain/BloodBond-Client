import Logo from "../../components/shared/Logo";
import { Button } from "../../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Badge } from "../../components/ui/badge";
import { Separator } from "../../components/ui/separator";
import { ArrowRight, Droplets, HeartHandshake, Users } from "lucide-react";

export default function Home() {
    return (
        <main className="min-h-screen bg-muted px-4 py-12 sm:px-6 lg:py-16">
            <div className="mx-auto max-w-5xl space-y-8">
                <header className="space-y-6">
                    <Logo />
                    <div className="max-w-2xl space-y-3">
                        <Badge className="bg-accent text-accent-foreground">Every Drop Matters</Badge>
                        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Your blood. Someone&apos;s <span className="text-primary">tomorrow.</span></h1>
                        <p className="leading-relaxed text-muted-foreground">Connect with blood donors, respond to urgent requests and become part of a community dedicated to saving lives.</p>
                        <div className="flex flex-wrap gap-3 pt-2">
                            <Button size="lg">Join as a Donor <ArrowRight /></Button>
                            <Button size="lg" variant="outline">Search Donors</Button>
                        </div>
                    </div>
                </header>
                <Separator />
                <div className="grid gap-4 sm:grid-cols-3">
                    <Card>
                        <CardHeader>
                            <Users className="size-6 text-primary" />
                            <CardDescription>Registered Donors</CardDescription>
                            <CardTitle className="font-heading text-3xl font-bold">248</CardTitle>
                        </CardHeader>
                    </Card>
                    <Card>
                        <CardHeader>
                            <Droplets className="size-6 text-primary" />
                            <CardDescription>Donation Requests</CardDescription>
                            <CardTitle className="font-heading text-3xl font-bold">186</CardTitle>
                        </CardHeader>
                    </Card>
                    <Card>
                        <CardHeader>
                            <HeartHandshake className="size-6 text-success" />
                            <CardDescription>Completed Donations</CardDescription>
                            <CardTitle className="font-heading text-3xl font-bold">142</CardTitle>
                        </CardHeader>
                    </Card>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-heading text-lg">Component Styles</CardTitle>
                            <CardDescription>BloodBond buttons and form elements.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email address</Label>
                                <Input id="email" type="email" placeholder="Enter your email" />
                            </div>
                            <div className="flex flex-wrap gap-2">
                                <Button>Primary</Button>
                                <Button variant="secondary">Secondary</Button>
                                <Button variant="outline">Outline</Button>
                                <Button variant="destructive">Delete</Button>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-heading text-lg">Donation Statuses</CardTitle>
                            <CardDescription>Semantic colors for donation requests.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex flex-wrap gap-2">
                                <Badge className="bg-warning/10 text-warning">Pending</Badge>
                                <Badge className="bg-info/10 text-info">In Progress</Badge>
                                <Badge className="bg-success/10 text-success">Done</Badge>
                                <Badge className="bg-destructive/10 text-destructive">Canceled</Badge>
                            </div>
                            <Separator />
                            <div className="flex flex-wrap gap-2">
                                {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(group => (
                                    <Badge key={group} className="bg-accent text-accent-foreground">{group}</Badge>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </main>
    );
}
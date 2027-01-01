import { MessageCircle, Phone, MapPin } from "lucide-react";
import ContactForm from "./ContactForm";

export default function Contact() {
    const phone = process.env.CONTACT_PHONE?.trim();

    return (
        <section id="contact" className="scroll-mt-24 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
                <div className="space-y-6">
                    <p className="text-sm font-semibold tracking-wider text-primary uppercase">Contact us</p>
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Let&apos;s get in touch.</h2>
                    <p className="max-w-md leading-relaxed text-muted-foreground">Have questions about BloodBond, blood donation or joining our community? Send us a message.</p>
                    <div className="space-y-5">
                        <div className="flex items-start gap-4">
                            <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                                <MessageCircle className="size-5" />
                            </div>
                            <div>
                                <h3 className="font-semibold">General inquiries</h3>
                                <p className="mt-1 text-sm text-muted-foreground">Use the contact form to reach our team.</p>
                            </div>
                        </div>
                        {phone && (
                            <div className="flex items-start gap-4">
                                <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                                    <Phone className="size-5" />
                                </div>
                                <div>
                                    <h3 className="font-semibold">Phone</h3>
                                    <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="mt-1 block text-sm text-muted-foreground hover:text-primary">{phone}</a>
                                </div>
                            </div>
                        )}
                        <div className="flex items-start gap-4">
                            <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                                <MapPin className="size-5" />
                            </div>
                            <div>
                                <h3 className="font-semibold">Serving Bangladesh</h3>
                                <p className="mt-1 text-sm text-muted-foreground">Connecting donors across districts and upazilas.</p>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-lg border bg-muted p-4 text-xs leading-relaxed text-muted-foreground">BloodBond is not an emergency medical service. For urgent medical assistance, contact your nearest hospital or emergency service. Please do not include sensitive medical records in your message.</div>
                </div>
                <div className="rounded-2xl border bg-card p-5 shadow-sm sm:p-8">
                    <h3 className="mb-2 text-xl font-semibold">Send us a message</h3>
                    <p className="mb-6 text-sm text-muted-foreground">Complete the form below to get in touch.</p>
                    <ContactForm />
                </div>
            </div>
        </section>
    );
}
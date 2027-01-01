import { DONATION_STEPS } from "../../constants/home";

export default function HowItWorks() {
    return (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="mx-auto mb-12 max-w-2xl space-y-3 text-center">
                <p className="text-sm font-semibold tracking-wider text-primary uppercase">How it works</p>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">A few steps. A meaningful difference.</h2>
                <p className="leading-relaxed text-muted-foreground">Whether you need blood or want to help someone, BloodBond makes it easier to connect.</p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
                {DONATION_STEPS.map(({ icon: Icon, title, description }, index) => (
                    <article key={title} className="group relative rounded-2xl border bg-card p-7 transition-shadow hover:shadow-md">
                        <span aria-hidden="true" className="absolute top-5 right-6 text-4xl font-bold text-primary/10">{String(index + 1).padStart(2, "0")}</span>
                        <div className="mb-6 flex size-14 items-center justify-center rounded-xl bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                            <Icon className="size-7" />
                        </div>
                        <h3 className="mb-3 text-xl font-semibold">{title}</h3>
                        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}
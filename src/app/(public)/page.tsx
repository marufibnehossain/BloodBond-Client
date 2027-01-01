import type { Metadata } from "next";
import Hero from "../../components/home/Hero";
import TrustStrip from "../../components/home/TrustStrip";
import HowItWorks from "../../components/home/HowItWorks";
import WhyDonate from "../../components/home/WhyDonate";
import BloodGroups from "../../components/home/BloodGroups";
import CommunityCTA from "../../components/home/CommunityCTA";
import Contact from "../../components/home/Contact";

export const metadata: Metadata = {
    title: {
        absolute: "BloodBond | Connecting Donors. Saving Lives."
    },
    description: "Connect with potential blood donors across Bangladesh, explore blood donation requests and join a community dedicated to voluntary blood donation."
};

export default function HomePage() {
    return (
        <>
            <Hero />
            <TrustStrip />
            <HowItWorks />
            <WhyDonate />
            <BloodGroups />
            <CommunityCTA />
            <Contact />
        </>
    );
}
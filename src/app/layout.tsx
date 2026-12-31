import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Toaster } from "../components/ui/sonner";

const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin"],
    display: "swap"
});

const jakarta = Plus_Jakarta_Sans({
    variable: "--font-jakarta",
    subsets: ["latin"],
    display: "swap"
});

export const metadata: Metadata = {
    title: {
        default: "BloodBond | Connecting Donors. Saving Lives.",
        template: "%s | BloodBond"
    },
    description: "BloodBond connects blood donors with people in need across Bangladesh. Find donors, create donation requests and contribute to saving lives.",
    applicationName: "BloodBond"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
            <body className="min-h-screen font-sans antialiased">
                {children}
                <Toaster position="top-right" richColors closeButton theme="light" />
            </body>
        </html>
    );
}
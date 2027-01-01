import { UserRoundPlus, Search, HeartHandshake, HeartPulse, UsersRound, Droplets } from "lucide-react";

export const DONATION_STEPS = [
    {
        icon: UserRoundPlus,
        title: "Create an account",
        description: "Register with your blood group and location to become part of our donor community."
    },
    {
        icon: Search,
        title: "Find a match",
        description: "Search for potential donors or explore blood donation requests based on your needs."
    },
    {
        icon: HeartHandshake,
        title: "Make a difference",
        description: "Connect with people in need and arrange a voluntary donation through a healthcare facility."
    }
];

export const DONATION_BENEFITS = [
    {
        icon: HeartPulse,
        title: "Support patients in need",
        description: "Donated blood supports patients undergoing surgery, medical treatment and emergency care."
    },
    {
        icon: UsersRound,
        title: "Strengthen your community",
        description: "Help build a community that supports one another during difficult moments."
    },
    {
        icon: Droplets,
        title: "Make every donation count",
        description: "Eligible voluntary donors contribute to maintaining an available blood supply."
    }
];
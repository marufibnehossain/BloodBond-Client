import type { ContactInput, ContactFormErrors } from "../types/contact";

export const validateContact = (input: ContactInput): ContactFormErrors => {
    const errors: ContactFormErrors = {};
    const name = input.name.trim();
    const email = input.email.trim();
    const subject = input.subject.trim();
    const message = input.message.trim();

    if (name.length < 2 || name.length > 80) errors.name = "Name must contain 2 to 80 characters.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) errors.email = "Enter a valid email address.";
    if (subject.length < 3 || subject.length > 120) errors.subject = "Subject must contain 3 to 120 characters.";
    if (message.length < 10 || message.length > 2000) errors.message = "Message must contain 10 to 2000 characters.";

    return errors;
};
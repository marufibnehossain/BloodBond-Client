export interface ContactInput {
    name: string;
    email: string;
    subject: string;
    message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactInput, string>>;
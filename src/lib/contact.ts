import { z } from "zod";

export const contactReasons = ["lessons", "research", "talks", "other"] as const;
export type ContactReason = (typeof contactReasons)[number];

export interface ContactMessages {
  name: string;
  email: string;
  message: string;
}

const defaultMessages: ContactMessages = {
  name: "Name is required.",
  email: "A valid email is required.",
  message: "Message must be at least 10 characters.",
};

/**
 * Esquema compartido por el formulario (cliente) y el endpoint (servidor),
 * para que la validación sea idéntica en ambos lados.
 */
export function createContactSchema(messages: ContactMessages = defaultMessages) {
  return z.object({
    name: z.string().trim().min(2, messages.name).max(100, messages.name),
    email: z.string().trim().pipe(z.email(messages.email)),
    reason: z.enum(contactReasons),
    message: z.string().trim().min(10, messages.message).max(5000, messages.message),
    /** Honeypot: los humanos no lo ven; si viene con texto es un bot. */
    website: z.string().max(0).optional(),
  });
}

export type ContactInput = z.infer<ReturnType<typeof createContactSchema>>;

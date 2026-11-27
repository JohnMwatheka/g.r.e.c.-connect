import { z } from "zod";

const singleLine = /^[^\r\n\u0000-\u001f\u007f]+$/;

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "Your name must be 100 characters or fewer.")
    .regex(singleLine, "Please enter your name on one line."),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .max(255, "Your email address must be 255 characters or fewer."),
  subject: z
    .string()
    .trim()
    .min(3, "Please add a subject.")
    .max(120, "Your subject must be 120 characters or fewer.")
    .regex(singleLine, "Please keep the subject on one line."),
  message: z
    .string()
    .trim()
    .min(10, "Please include a little more detail.")
    .max(2000, "Your message must be 2,000 characters or fewer."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
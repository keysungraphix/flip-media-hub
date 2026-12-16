import { z } from "zod";
import { serviceTitles } from "@/data/services";

/** Shared by the client form (React Hook Form) and the server API route. */

export const budgetOptions = [
  "Under $1,000",
  "$1,000–$3,000",
  "$3,000–$5,000",
  "$5,000–$10,000",
  "$10,000+",
  "Not sure yet",
] as const;

export const timelineOptions = ["Immediately", "Within 30 days", "Within 1–3 months", "Just exploring"] as const;

const phonePattern = /^[+()\d\s-]{6,20}$/;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Please keep your name under 100 characters."),
  company: z
    .string()
    .trim()
    .min(2, "Please enter your brand or company name.")
    .max(120, "Please keep this under 120 characters."),
  email: z.string().trim().min(1, "Please enter your email address.").email("Please enter a valid email address.").max(160),
  phone: z
    .string()
    .trim()
    .max(20, "Please enter a valid phone number.")
    .refine((v) => v === "" || phonePattern.test(v), "Please enter a valid phone number.")
    .optional()
    .or(z.literal("")),
  service: z.enum(serviceTitles, { message: "Please choose the service you’re interested in." }),
  budget: z.enum(budgetOptions).optional().or(z.literal("")),
  timeline: z.enum(timelineOptions).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(20, "Please tell us a little more about your goals (at least 20 characters).")
    .max(3000, "Please keep your message under 3,000 characters."),
  consent: z.literal(true, { message: "Please confirm we can use these details to respond." }),
  /** Honeypot: must stay empty. Real users never see this field. */
  website: z.string().max(0).optional().or(z.literal("")),
  /** Timestamp (ms) when the form was first rendered — used as a time-trap. */
  startedAt: z.number().int().positive().optional(),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;

export const newsletterSchema = z.object({
  email: z.string().trim().min(1, "Please enter your email address.").email("Please enter a valid email address.").max(160),
  website: z.string().max(0).optional().or(z.literal("")),
});

export type NewsletterData = z.output<typeof newsletterSchema>;

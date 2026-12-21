import { needs, type Need } from "@/data/enquiry";

export type Enquiry = { name: string; email: string; need: Need; message: string };
export type EnquiryErrors = Partial<Record<"name" | "email" | "message", string>>;

/** Hidden field that people never see or fill in. Anything in it marks the sender as a bot. */
export const HONEYPOT_FIELD = "company";

/** Submissions faster than this after the form loads come from bots. */
export const MIN_FILL_MS = 3000;

export const limits = { name: 120, email: 254, message: 5000 };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Trims and checks an enquiry. Shared by the form (instant feedback) and the API route (the real check). */
export function validateEnquiry(input: Record<string, unknown>): { enquiry: Enquiry; errors: EnquiryErrors } {
  const text = (key: string) => (typeof input[key] === "string" ? (input[key] as string).trim() : "");
  const need = needs.find((n) => n === input.need) ?? "Not sure yet";
  const enquiry: Enquiry = { name: text("name"), email: text("email"), need, message: text("message") };

  const errors: EnquiryErrors = {};
  if (!enquiry.name) errors.name = "Add your name so I know who to reply to.";
  else if (enquiry.name.length > limits.name) errors.name = `Keep your name under ${limits.name} characters.`;
  if (!EMAIL_PATTERN.test(enquiry.email) || enquiry.email.length > limits.email) {
    errors.email = "Add an email address like name@business.co.uk.";
  }
  if (enquiry.message.length > limits.message) {
    errors.message = `Keep this under ${limits.message.toLocaleString("en-GB")} characters, or email me directly.`;
  }
  return { enquiry, errors };
}

export function hasErrors(errors: EnquiryErrors) {
  return Object.keys(errors).length > 0;
}

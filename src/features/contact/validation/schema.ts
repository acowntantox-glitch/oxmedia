import { z } from "zod";
import { contactMessages as m } from "../data";

export const MESSAGE_MAX = 5000;

/**
 * Enquiry schema — shared by the browser (instant feedback) and the API route (authoritative).
 * Same rules as the prototype: a name of at least 2 characters and a valid email; the message
 * is optional. Field order matters: the first failing field is the one reported.
 */
export const enquirySchema = z.object({
  // Single line: collapse any whitespace (incl. line breaks) so a name can't add lines to the email.
  name: z
    .string()
    .transform((s) => s.replace(/\s+/g, " ").trim())
    .pipe(z.string().min(2, m.nameRequired).max(120, m.nameRequired)),
  email: z.string().trim().max(254, m.emailInvalid).pipe(z.email(m.emailInvalid)),
  message: z.string().trim().max(MESSAGE_MAX, m.messageTooLong).default(""),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;
export type EnquiryField = keyof Enquiry;

/** Fields in the order they are checked and shown in the form. */
export const ENQUIRY_FIELDS: readonly EnquiryField[] = ["name", "email", "message"];

/** First validation error per field. */
export type EnquiryFieldErrors = Partial<Record<EnquiryField, string>>;

export function firstFieldErrors(error: z.ZodError): EnquiryFieldErrors {
  const out: EnquiryFieldErrors = {};
  for (const issue of error.issues) {
    const field = issue.path[0];
    if (typeof field === "string" && ENQUIRY_FIELDS.includes(field as EnquiryField) && !(field in out)) {
      out[field as EnquiryField] = issue.message;
    }
  }
  return out;
}

/** The first field (in form order) that has an error, if any. */
export function firstInvalidField(errors: EnquiryFieldErrors): EnquiryField | null {
  return ENQUIRY_FIELDS.find((f) => errors[f]) ?? null;
}

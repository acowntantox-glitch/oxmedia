import "server-only";
import { z } from "zod";

/**
 * Server-only environment. Never import this from client code (`server-only` enforces it).
 * Read lazily so the site still builds and renders when email isn't configured yet —
 * the contact API then answers 503 instead of crashing.
 */
const emailEnvSchema = z.object({
  RESEND_API_KEY: z.string().min(1),
  /** Inbox that receives enquiries (the official OX Media address). */
  CONTACT_TO_EMAIL: z.email(),
  /** Verified Resend sender, e.g. "OX Media Website <website@your-domain>". */
  CONTACT_FROM_EMAIL: z.string().min(3),
});

export type EmailEnv = z.infer<typeof emailEnvSchema>;

export function getEmailEnv(): EmailEnv | null {
  const parsed = emailEnvSchema.safeParse(process.env);
  return parsed.success ? parsed.data : null;
}

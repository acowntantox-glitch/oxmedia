import "server-only";
import { Resend } from "resend";
import type { EmailEnv } from "@/config/env.server";
import type { Enquiry } from "../validation/schema";

export type SendResult = { ok: true; id: string | null } | { ok: false; reason: string };

/** Header values must be single-line. */
const singleLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

/**
 * Send a validated enquiry to the OX Media inbox via Resend. Nothing is stored.
 * Plain-text email only (no HTML, so visitor input can't inject markup). Replies go to the visitor.
 * Never throws: provider and network failures come back as { ok: false }.
 */
export async function sendEnquiryEmail(enquiry: Enquiry, env: EmailEnv): Promise<SendResult> {
  const { name, email, message } = enquiry;

  const text = [
    "New enquiry from the OX Media website",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    "",
    "Message:",
    message || "(no message)",
  ].join("\n");

  try {
    const resend = new Resend(env.RESEND_API_KEY);
    const { data, error } = await resend.emails.send({
      from: env.CONTACT_FROM_EMAIL,
      to: [env.CONTACT_TO_EMAIL],
      replyTo: singleLine(email),
      subject: `New enquiry — ${singleLine(name)}`,
      text,
    });
    if (error) return { ok: false, reason: `${error.name}: ${error.message}` };
    return { ok: true, id: data?.id ?? null };
  } catch (err) {
    return { ok: false, reason: err instanceof Error ? err.message : String(err) };
  }
}

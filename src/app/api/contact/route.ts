import { getEmailEnv } from "@/config/env.server";
import { contactMessages } from "@/features/contact/data";
import { sendEnquiryEmail } from "@/features/contact/services/email";
import { enquirySchema, firstFieldErrors } from "@/features/contact/validation/schema";

/** Generous cap for name + email + a 5,000-character message as JSON. */
const MAX_BODY_BYTES = 32 * 1024;

const json = (body: unknown, status = 200) => Response.json(body, { status });

/**
 * POST /api/contact — validate an enquiry and email it to OX Media via Resend.
 * No database, no storage, no CRM. Only reports success when Resend accepted the email.
 *
 *   200 { ok: true }                    email accepted by Resend
 *   400 { ok: false, fieldErrors }      validation failed (server-side, same rules as the form)
 *   400 / 413 { ok: false, error }      malformed or oversized request
 *   503 { ok: false, error }            email not configured (env vars missing)
 *   502 { ok: false, error }            Resend rejected the email or could not be reached
 */
export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return json({ ok: false, error: "Request too large." }, 413);

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return json({ ok: false, fieldErrors: firstFieldErrors(parsed.error) }, 400);
  }

  const env = getEmailEnv();
  if (!env) {
    console.error("[contact] Email is not configured: set RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL.");
    return json({ ok: false, error: contactMessages.failed }, 503);
  }

  const result = await sendEnquiryEmail(parsed.data, env);
  if (!result.ok) {
    console.error("[contact] Email not sent:", result.reason);
    return json({ ok: false, error: contactMessages.failed }, 502);
  }

  return json({ ok: true });
}

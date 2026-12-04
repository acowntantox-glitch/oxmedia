import { siteConfig } from "@/config/site";

type EnquiryDraft = { name?: string; email?: string; message?: string };

/** Greeting used when the visitor hasn't filled in anything yet. */
const GENERIC_GREETING = "Hi OX Media, I’d like to talk about a project.";

/** Compose a WhatsApp message from whatever the visitor has typed so far. */
export function composeWhatsAppMessage({ name, email, message }: EnquiryDraft): string {
  const n = name?.trim();
  const e = email?.trim();
  const msg = message?.trim();
  if (!n && !e && !msg) return GENERIC_GREETING;

  return [
    n ? `Hi OX Media, this is ${n}.` : "Hi OX Media,",
    msg || "I’d like to talk about a project.",
    e ? `You can also reach me at ${e}.` : null,
  ]
    .filter(Boolean)
    .join("\n\n");
}

/**
 * Official Click-to-Chat link: https://wa.me/<number>?text=<url-encoded text>.
 * Opens WhatsApp with the text prefilled; the visitor still presses Send themselves.
 */
export function buildWhatsAppUrl(text?: string, number: string = siteConfig.contact.whatsappNumber): string {
  const base = `https://wa.me/${number.replace(/\D/g, "")}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

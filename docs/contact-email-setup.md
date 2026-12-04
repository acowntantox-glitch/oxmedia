# Contact form email: production setup

The quick-note form posts to `POST /api/contact`, which validates the enquiry and sends it as a
plain-text email through [Resend](https://resend.com). Nothing is stored: no database, CRM or log of enquiries.

**Until the values below are set, the form cannot send.** Visitors see
"Sorry, your message couldn’t be sent. Please try again, or reach us on WhatsApp." (HTTP 503) and
their text stays in the form. The site never pretends an enquiry was sent.

## Values OX Media must provide

| Variable | What it is | Status |
|---|---|---|
| `CONTACT_TO_EMAIL` | The official OX Media inbox that receives enquiries | **Needed: not in the prototype** |
| `CONTACT_FROM_EMAIL` | Sender address on a domain verified in Resend, e.g. `OX Media Website <website@your-domain>` | **Needed** |
| `RESEND_API_KEY` | API key from Resend (Dashboard → API Keys), "Sending access" is enough | **Needed** |
| `NEXT_PUBLIC_SITE_URL` | Production origin, e.g. `https://example.com` (canonical URLs, sitemap, share images) | **Needed** |

Phone, WhatsApp number and address come from the prototype and live in `src/config/site.ts`.

## Steps

1. **Resend account**: create one under OX Media's own email address.
2. **Verify the sending domain** (Resend → Domains → Add domain), then add the DNS records it shows
   (SPF/DKIM, optionally DMARC) at the domain's DNS provider. Wait until it shows **Verified**.
   Without this, Resend rejects the sender and the form shows the error message.
3. **Create an API key** with sending access.
4. **Set the four variables** in the hosting provider's environment settings (Production).
   Locally: copy `.env.example` to `.env.local`. Never commit real values.
5. **Redeploy**, then send a real test enquiry from the live site and confirm it arrives, including
   that "Reply" goes to the visitor's address (the email is sent with `replyTo` = visitor).

## What the email looks like

- **From:** `CONTACT_FROM_EMAIL` · **To:** `CONTACT_TO_EMAIL` · **Reply-To:** the visitor
- **Subject:** `New enquiry — {name}`
- **Body:** name, email and message as plain text (no HTML).

## Responses (for debugging)

| Status | Meaning | Visitor sees |
|---|---|---|
| 200 | Resend accepted the email | Green tick + "Thanks, {first name}…" |
| 400 | Validation failed (same rules as the form) | The field's message |
| 413 | Request over 32 KB | Error message |
| 503 | Email variables missing | Error message |
| 502 | Resend rejected the email or was unreachable | Error message |

Failures are logged on the server as `[contact] …` (no visitor data beyond what Resend returns).

## Testing without sending real email

The Resend SDK honours `RESEND_BASE_URL`. Point it at a local mock of `POST /emails` together with
placeholder values for the other variables to exercise success and failure paths without contacting
Resend. Do **not** set `RESEND_BASE_URL` in production.

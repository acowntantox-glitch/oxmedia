"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { cn } from "@/lib/cn";
import type { CSSVars } from "@/types/css";
import { contactCopy, contactMessages } from "../data";
import { EMPTY_DRAFT, enquiryDraft, type EnquiryDraft } from "../enquiryDraft";
import {
  enquirySchema,
  firstFieldErrors,
  firstInvalidField,
  type EnquiryField,
  type EnquiryFieldErrors,
} from "../validation/schema";
import styles from "./Contact.module.css";

/** How long the "sent" state stays before the form resets (prototype). */
const RESET_AFTER_MS = 4500;
/** Give up waiting for the server after this long and report a failure. */
const REQUEST_TIMEOUT_MS = 20_000;

type Status =
  | { kind: "idle" }
  | { kind: "invalid"; text: string }
  | { kind: "sending"; text: string }
  | { kind: "sent"; text: string }
  | { kind: "failed"; text: string };

const FIELDS: ReadonlyArray<{
  name: EnquiryField;
  label: string;
  n: string;
  type?: string;
  autoComplete?: string;
  multiline?: boolean;
  required?: boolean;
}> = [
  { name: "name", label: contactCopy.form.fields.name, n: "01", autoComplete: "name", required: true },
  { name: "email", label: contactCopy.form.fields.email, n: "02", type: "email", autoComplete: "email", required: true },
  { name: "message", label: contactCopy.form.fields.message, n: "03", multiline: true },
];

type SendOutcome = { ok: true } | { ok: false; fieldErrors?: EnquiryFieldErrors };

async function postEnquiry(values: EnquiryDraft): Promise<SendOutcome> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
      signal: controller.signal,
    });
    const body = (await res.json().catch(() => null)) as { ok?: boolean; fieldErrors?: EnquiryFieldErrors } | null;
    if (res.ok && body?.ok === true) return { ok: true };
    return { ok: false, fieldErrors: body?.fieldErrors };
  } catch {
    return { ok: false }; // network error or timeout
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Quick-note form (prototype design): three underlined fields with floating labels, a status line
 * that opens only when there is something to say, and a round send button that turns into a tick.
 * Sends through /api/contact (Resend). It only shows "sent" when the server confirms the email was
 * accepted; while a request is in flight, further submissions are ignored.
 */
export function ContactForm() {
  const [values, setValues] = useState<EnquiryDraft>(EMPTY_DRAFT);
  const [badField, setBadField] = useState<EnquiryField | null>(null);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  /** Last text shown, kept while the status line collapses so it doesn't blank mid-animation. */
  const [lastText, setLastText] = useState("");
  const busy = useRef(false);
  const resetTimer = useRef(0);
  const fieldRefs = useRef<Partial<Record<EnquiryField, HTMLInputElement | HTMLTextAreaElement | null>>>({});

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const show = (next: Status) => {
    setStatus(next);
    if (next.kind !== "idle") setLastText(next.text);
  };

  const rejectField = (errors: EnquiryFieldErrors) => {
    const field = firstInvalidField(errors);
    if (!field) return false;
    setBadField(field);
    fieldRefs.current[field]?.focus();
    show({ kind: "invalid", text: errors[field] ?? "" });
    return true;
  };

  const onChange = (field: EnquiryField) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [field]: e.target.value };
    setValues(next);
    enquiryDraft.set(next);
    if (badField === field) setBadField(null);
    if (status.kind === "invalid") show({ kind: "idle" });
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy.current) return; // in flight or showing "sent": ignore repeat submits

    const parsed = enquirySchema.safeParse(values);
    if (!parsed.success) {
      rejectField(firstFieldErrors(parsed.error));
      return;
    }

    busy.current = true;
    setBadField(null);
    show({ kind: "sending", text: contactMessages.sending });

    const outcome = await postEnquiry(values);

    if (outcome.ok) {
      const firstName = parsed.data.name.split(/\s+/)[0] ?? parsed.data.name;
      show({ kind: "sent", text: contactMessages.sent(firstName) });
      resetTimer.current = window.setTimeout(() => {
        setValues(EMPTY_DRAFT);
        enquiryDraft.set(EMPTY_DRAFT);
        show({ kind: "idle" });
        busy.current = false;
      }, RESET_AFTER_MS);
      return;
    }

    busy.current = false;
    if (outcome.fieldErrors && rejectField(outcome.fieldErrors)) return;
    show({ kind: "failed", text: contactMessages.failed });
  };

  const sending = status.kind === "sending";
  const sent = status.kind === "sent";

  return (
    <form className={cn(styles.form, "rv")} style={{ "--i": 2 } as CSSVars} noValidate onSubmit={onSubmit} aria-busy={sending}>
      <h3>{contactCopy.form.title}</h3>
      <p className={styles.formSub}>{contactCopy.form.subtitle}</p>

      {FIELDS.map((f) => {
        const id = `f-${f.name}`;
        const Control = f.multiline ? "textarea" : "input";
        return (
          <div key={f.name} className={cn(styles.fc, badField === f.name && styles.bad)}>
            <Control
              ref={(el: HTMLInputElement | HTMLTextAreaElement | null) => {
                fieldRefs.current[f.name] = el;
              }}
              id={id}
              name={f.name}
              type={f.multiline ? undefined : (f.type ?? "text")}
              rows={f.multiline ? 3 : undefined}
              placeholder=" "
              autoComplete={f.autoComplete}
              aria-required={f.required || undefined}
              aria-invalid={badField === f.name || undefined}
              aria-describedby={badField === f.name ? "contact-status" : undefined}
              value={values[f.name]}
              onChange={onChange(f.name)}
              readOnly={sending}
            />
            <label htmlFor={id}>{f.label}</label>
            <span className={styles.n} aria-hidden="true">
              {f.n}
            </span>
          </div>
        );
      })}

      <p
        id="contact-status"
        className={cn(
          styles.msg,
          status.kind !== "idle" && styles.on,
          (status.kind === "invalid" || status.kind === "failed") && styles.msgBad,
          sent && styles.msgGood,
          sending && styles.msgInfo,
        )}
        role="status"
      >
        <span>{lastText}</span>
      </p>

      <div className={styles.ft}>
        <p className={styles.fine}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="5" y="11" width="14" height="9" rx="2" />
            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
          </svg>
          {contactCopy.form.privacy}
        </p>
        <button
          className={cn(styles.go, sent && styles.done)}
          type="submit"
          disabled={sending}
          aria-label={sent ? contactCopy.form.sentLabel : contactCopy.form.submitLabel}
        >
          <svg className={styles.ar2} viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
          <svg className={styles.ck} viewBox="0 0 24 24" aria-hidden="true">
            <path d="m5 12 5 5L20 7" />
          </svg>
        </button>
      </div>
    </form>
  );
}

"use client";

import { useSyncExternalStore } from "react";
import { contactCopy } from "../data";
import { enquiryDraft } from "../enquiryDraft";
import { buildWhatsAppUrl, composeWhatsAppMessage } from "../services/whatsapp";
import { ContactAction } from "./ContactAction";

/**
 * "Message on WhatsApp" — official Click-to-Chat link, prefilled with whatever the visitor has
 * typed in the quick-note form (or a short greeting). WhatsApp opens with the text ready; the
 * visitor still presses Send themselves. Nothing is sent automatically.
 */
export function WhatsAppAction() {
  const draft = useSyncExternalStore(enquiryDraft.subscribe, enquiryDraft.get, enquiryDraft.getServer);

  return (
    <ContactAction
      href={buildWhatsAppUrl(composeWhatsAppMessage(draft))}
      icon="whatsapp"
      label={contactCopy.actions.whatsapp.label}
      value={contactCopy.actions.whatsapp.value}
      external
    />
  );
}

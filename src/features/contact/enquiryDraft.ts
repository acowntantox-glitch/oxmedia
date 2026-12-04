/**
 * What the visitor has typed into the quick-note form, shared with the WhatsApp action so it can
 * prefill the chat. In memory only — never persisted or sent anywhere by this store.
 */

export type EnquiryDraft = { name: string; email: string; message: string };

export const EMPTY_DRAFT: EnquiryDraft = { name: "", email: "", message: "" };

let draft: EnquiryDraft = EMPTY_DRAFT;
const listeners = new Set<() => void>();

export const enquiryDraft = {
  get: () => draft,
  getServer: () => EMPTY_DRAFT,
  set(next: EnquiryDraft) {
    draft = next;
    listeners.forEach((l) => l());
  },
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};

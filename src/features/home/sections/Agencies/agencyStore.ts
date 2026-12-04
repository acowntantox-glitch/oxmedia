/**
 * Which agency row is open (only one at a time, all closed initially — as in the prototype).
 * A tiny external store so other parts of the page (the footer's agency links) can open a row
 * without prop drilling or context.
 */

type Listener = () => void;

let openSlug: string | null = null;
const listeners = new Set<Listener>();

function set(next: string | null) {
  if (next === openSlug) return;
  openSlug = next;
  listeners.forEach((l) => l());
}

export const agencyStore = {
  get: () => openSlug,
  /** Server render: everything closed. */
  getServer: (): string | null => null,
  subscribe(listener: Listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  /** Row click: open it (closing any other), or close it if it is already open. */
  toggle(slug: string) {
    set(openSlug === slug ? null : slug);
  },
};

/** Open an agency row without toggling it closed (prototype footer-link behaviour). */
export function openAgency(slug: string) {
  set(slug);
}

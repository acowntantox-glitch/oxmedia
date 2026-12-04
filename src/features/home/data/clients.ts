/**
 * Client logos.
 *
 * There are NO real client logos yet. The prototype shows generated placeholders
 * ("Client 01"…); those are kept for development only — the section is disabled in
 * production by `siteConfig.features.clients`. Replace `clientLogos` with real logos
 * (shown with permission) and then enable the section.
 */

export const clientsIntro = {
  label: { start: "In good company", end: "Clients" },
  title: ["Trusted by brands", "across the UAE."],
  /** Placeholder intro copy from the prototype — confirm before launch. */
  body: "Startups, retailers, restaurants, developers and public bodies across the Emirates work with OX.",
} as const;

export type ClientLogo =
  | { kind: "image"; name: string; src: string; width: number; height: number }
  | {
      kind: "placeholder";
      name: string;
      /** Typographic style of the placeholder, as in the prototype */
      style: "" | "serif" | "wide" | "light";
      /** Index into the placeholder glyph set, or null for text only */
      glyph: number | null;
      sub?: string;
    };

const words = ["Client", "Brand", "Studio", "Group", "Co.", "Labs"] as const;
const styles = ["", "serif", "wide", "light"] as const;
export const PLACEHOLDER_GLYPH_COUNT = 8;

/** Prototype placeholder set (24 tiles, two rows of 12). */
export const placeholderLogos: readonly ClientLogo[] = Array.from({ length: 24 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  return {
    kind: "placeholder",
    name: `${words[i % 6]} ${n}`,
    style: styles[i % 4]!,
    glyph: i % 3 !== 2 ? i % PLACEHOLDER_GLYPH_COUNT : null,
    sub: i % 5 === 1 ? "Dubai" : undefined,
  };
});

/** Real client logos go here. */
export const clientLogos: readonly ClientLogo[] = [];

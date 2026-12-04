type Band = { top: number; bottom: number };

/**
 * Which question "owns" a viewport y (prototype hover behaviour): each question owns a
 * full-width horizontal band from its own top to the next question's top (the last one to its
 * bottom). Returns null when y is above the first question or below the last.
 */
export function bandIndexAt(y: number, rects: readonly Band[]): number | null {
  const first = rects[0];
  const last = rects[rects.length - 1];
  if (!first || !last || y < first.top || y > last.bottom) return null;
  const i = rects.findIndex((r, k) => y < (rects[k + 1]?.top ?? r.bottom));
  return i >= 0 ? i : null;
}

/** "01 / 05" counter shown above each answer. */
export const faqCounter = (index: number, total: number) =>
  `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

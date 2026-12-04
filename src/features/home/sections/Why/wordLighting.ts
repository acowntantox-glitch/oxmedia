/** Resting opacity of an unlit word (prototype). */
export const UNLIT = 0.18;

/** Scroll window: lighting starts when the statement's top is 80% down the viewport, and spans 35% of it. */
const START = 0.8;
const SPAN = 0.35;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Per-word opacity for the scroll-lit statement (the prototype's whyUpdate as a pure function).
 * @param top   the statement's top edge, as a fraction of the viewport height (rect.top / innerHeight)
 * @param count number of words
 * Words light one after another as `top` rises from 0.8 to 0.45, each fading .18 → 1;
 * scrolling back down reverses it. Below the viewport (top > 1) all words rest at .18.
 */
export function wordOpacities(top: number, count: number): number[] {
  if (top > 1) return Array.from({ length: count }, () => UNLIT);
  const progress = clamp01((START - top) / SPAN) * count;
  return Array.from({ length: count }, (_, i) => UNLIT + (1 - UNLIT) * clamp01(progress - i));
}

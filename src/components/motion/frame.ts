/**
 * One shared, rAF-throttled scroll/resize loop for every scroll-driven effect.
 * The prototype attached a separate scroll listener per effect; here all subscribers
 * run together at most once per animation frame, and listeners exist only while needed.
 *
 * Two phases per frame, to avoid layout thrashing:
 *   1. every subscriber MEASURES (reads layout) and may return a write function;
 *   2. all returned writes run afterwards (style/class changes only).
 * So no subscriber's writes can force another subscriber's reads to re-layout.
 */

export type FrameWrite = () => void;
/** Read layout here; return a function that applies the styles (or nothing). */
export type FrameMeasure = () => FrameWrite | void;

const subscribers = new Set<FrameMeasure>();
let scheduled = false;
let rafId = 0;

function flush() {
  scheduled = false;
  const writes: FrameWrite[] = [];
  subscribers.forEach((measure) => {
    const write = measure();
    if (write) writes.push(write);
  });
  writes.forEach((write) => write());
}

function schedule() {
  if (scheduled) return;
  scheduled = true;
  rafId = requestAnimationFrame(flush);
}

export function subscribeFrame(measure: FrameMeasure): () => void {
  if (subscribers.size === 0) {
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
  }
  subscribers.add(measure);
  return () => {
    subscribers.delete(measure);
    if (subscribers.size === 0) {
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      cancelAnimationFrame(rafId);
      scheduled = false;
    }
  };
}

/** Run one measure/write cycle immediately (used on mount). */
export function runFrameNow(measure: FrameMeasure): void {
  measure()?.();
}

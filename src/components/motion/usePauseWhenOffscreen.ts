"use client";

import { useEffect, type RefObject } from "react";

/** Attribute set on the observed element while it is outside the viewport. */
export const OFFSCREEN_ATTR = "data-offscreen";

/**
 * Marks an element with `data-offscreen` while it is not in the viewport, so CSS can pause its
 * infinite animations there (`[data-offscreen] … { animation-play-state: paused }`).
 * Purely a CPU/battery saving: nothing changes while the element is visible.
 * Measured before: the hero's tile flip caused ~54 layouts/s and the contact clock's pulse
 * ~60 style recalcs/s even when scrolled far away.
 */
export function usePauseWhenOffscreen(ref: RefObject<Element | null>): void {
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([entry]) => el.toggleAttribute(OFFSCREEN_ATTR, !(entry?.isIntersecting ?? true)));
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
}

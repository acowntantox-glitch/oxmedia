"use client";

import { useSyncExternalStore } from "react";

/**
 * Subscribe to a media query. Returns `serverValue` during SSR and hydration,
 * then the live value — without hydration mismatches.
 */
export function useMediaQuery(query: string, serverValue = false): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mql = matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => matchMedia(query).matches,
    () => serverValue,
  );
}

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

export const useReducedMotion = () => useMediaQuery(REDUCED_MOTION);

/**
 * Synchronous check for code that runs outside render (e.g. a frame callback on its very first
 * run, before useReducedMotion has switched from its server value). Browser only.
 */
export const prefersReducedMotion = () => matchMedia(REDUCED_MOTION).matches;

/** True for mouse/pen users; the prototype's hover-driven effects only run for these. */
export const useFinePointer = () => useMediaQuery("(hover: hover) and (pointer: fine)");

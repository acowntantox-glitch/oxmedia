"use client";

import { useEffect, useRef, type RefObject } from "react";
import { useFrame } from "@/components/motion/useFrame";
import { bandIndexAt } from "./hoverBands";

/** Delay so sweeping the pointer across the list doesn't flicker through answers (prototype). */
const HOVER_DELAY_MS = 60;

/** Band index under viewport y for the tabs inside `list` (reads layout). */
function indexAt(y: number | null, list: HTMLElement | null): number | null {
  if (y === null || !list) return null;
  const tabs = list.querySelectorAll<HTMLElement>('[role="tab"]');
  return bandIndexAt(y, Array.from(tabs, (t) => t.getBoundingClientRect()));
}

/**
 * Mouse/pen selection by horizontal bands (see bandIndexAt). The pointer anywhere across the
 * page at a question's height selects it — also while the page scrolls under a still pointer.
 * Touch input is ignored (taps select instead).
 *
 * Returns `forgetPointer()`: call it when the page is about to scroll by itself (e.g. a click
 * that scrolls the answer panel into view). Band selection then waits until the mouse really
 * moves to new coordinates — otherwise the page moving under a still pointer would select a
 * different question than the one clicked (bug inherited from the prototype).
 */
export function useHoverBands(list: RefObject<HTMLElement | null>, onPick: (index: number) => void): () => void {
  const pointerY = useRef<number | null>(null);
  const lastPoint = useRef<{ x: number; y: number } | null>(null);
  /** Coordinates at which the pointer was forgotten; events at the same spot are ignored. */
  const ignoreAt = useRef<{ x: number; y: number } | null>(null);
  const timer = useRef(0);
  const pick = useRef(onPick);

  useEffect(() => {
    pick.current = onPick;
  });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        pointerY.current = null;
        return;
      }
      // Browsers may send synthetic pointer events after a scroll without the mouse moving.
      const still = ignoreAt.current;
      if (still && still.x === e.clientX && still.y === e.clientY) return;
      ignoreAt.current = null;

      lastPoint.current = { x: e.clientX, y: e.clientY };
      pointerY.current = e.clientY;
      clearTimeout(timer.current);
      timer.current = window.setTimeout(() => {
        const i = indexAt(pointerY.current, list.current);
        if (i !== null) pick.current(i);
      }, HOVER_DELAY_MS);
    };
    const onLeave = () => {
      pointerY.current = null;
      clearTimeout(timer.current);
    };

    addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      clearTimeout(timer.current);
      removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [list]);

  // Page scrolling under a still pointer: re-pick (shared rAF loop, read then write).
  useFrame(() => {
    if (pointerY.current === null) return;
    const i = indexAt(pointerY.current, list.current); // read
    if (i !== null) return () => pick.current(i); // write
  });

  return () => {
    pointerY.current = null;
    ignoreAt.current = lastPoint.current;
    clearTimeout(timer.current);
  };
}

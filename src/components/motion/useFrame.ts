"use client";

import { useEffect, useRef } from "react";
import { runFrameNow, subscribeFrame, type FrameMeasure } from "./frame";

/**
 * Run `measure` on mount and then once per frame while the page scrolls or resizes.
 * `measure` reads layout and returns a function that writes styles imperatively
 * (no React state per frame). See frame.ts for the read/write phases.
 */
export function useFrame(measure: FrameMeasure, enabled = true): void {
  const latest = useRef(measure);

  useEffect(() => {
    latest.current = measure;
  });

  useEffect(() => {
    if (!enabled) return;
    const run: FrameMeasure = () => latest.current();
    runFrameNow(run);
    return subscribeFrame(run);
  }, [enabled]);
}

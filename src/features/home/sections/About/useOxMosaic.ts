"use client";

import { useRef, type PointerEvent, type RefObject } from "react";
import { useFrame } from "@/components/motion/useFrame";
import { useReducedMotion } from "@/components/motion/useMediaQuery";
import { mosaicScrollProgress, tilesFlippedAt, tilesNearPointer } from "./mosaic";

type MosaicClasses = { flipped: string; lit: string };

/**
 * OX mosaic behaviour (prototype):
 * - on scroll, tiles flip O→X one after another while the mark crosses the middle of the screen;
 * - under the pointer, nearby tiles flip and light up, and scroll flipping waits until it leaves.
 * Tile classes are toggled directly on the SVG elements — no React state per event.
 * Disabled entirely with reduced motion.
 */
export function useOxMosaic(root: RefObject<HTMLElement | null>, classes: MosaicClasses) {
  const reduce = useReducedMotion();
  const pointerInside = useRef(false);

  const setTiles = (cls: string, on: readonly boolean[]) =>
    root.current?.querySelectorAll("use").forEach((t, i) => t.classList.toggle(cls, on[i] ?? false));

  const measureScroll = () => {
    const el = root.current;
    if (!el || pointerInside.current) return;
    const flipped = tilesFlippedAt(mosaicScrollProgress(el.getBoundingClientRect(), innerHeight)); // read
    return () => setTiles(classes.flipped, flipped); // write
  };

  useFrame(measureScroll, !reduce);

  if (reduce) return {};

  return {
    onPointerMove(e: PointerEvent<HTMLElement>) {
      pointerInside.current = true;
      const near = tilesNearPointer(e.clientX, e.clientY, e.currentTarget.getBoundingClientRect());
      setTiles(classes.lit, near);
      setTiles(classes.flipped, near);
    },
    onPointerLeave() {
      pointerInside.current = false;
      setTiles(classes.lit, []);
      measureScroll()?.();
    },
  };
}

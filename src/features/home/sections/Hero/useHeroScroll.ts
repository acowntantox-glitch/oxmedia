"use client";

import { useEffect, type RefObject } from "react";
import { useFrame } from "@/components/motion/useFrame";
import { NAV_HERO_RESET, navHeroBridge } from "@/components/navigation/navHeroBridge";
import { computeHeroFrame } from "./heroScroll";

export type HeroScrollRefs = {
  hero: RefObject<HTMLElement | null>;
  stage: RefObject<HTMLElement | null>;
  panel: RefObject<HTMLElement | null>;
  clone: RefObject<HTMLElement | null>;
  meta: RefObject<HTMLElement | null>;
};

/**
 * Scroll-driven hero: grows the blue panel from its resting inset to full-bleed,
 * keeps the white headline copy aligned, fades the meta row, and feeds the nav.
 * Reads layout first, then writes (see frame.ts).
 */
export function useHeroScroll({ hero, stage, panel, clone, meta }: HeroScrollRefs): void {
  useFrame(() => {
    const heroEl = hero.current;
    const stageEl = stage.current;
    if (!heroEl || !stageEl) return;

    // --- read ---
    const r = heroEl.getBoundingClientRect();
    const s = stageEl.getBoundingClientRect();
    const stageWidth = stageEl.clientWidth;
    const stageHeight = stageEl.clientHeight;
    const f = computeHeroFrame({
      heroTop: r.top,
      heroHeight: r.height,
      heroBottom: r.bottom,
      stageTop: s.top,
      stageWidth,
      stageHeight,
      viewportWidth: innerWidth,
      viewportHeight: innerHeight,
    });

    // --- write ---
    return () => {
      const [top, side, bottom] = f.inset;
      if (panel.current) panel.current.style.inset = `${top}% ${side}% ${bottom}% ${side}%`;
      if (clone.current) {
        Object.assign(clone.current.style, {
          left: `${f.cloneLeft}px`,
          top: `${f.cloneTop}px`,
          width: `${stageWidth}px`,
          height: `${stageHeight}px`,
        });
      }
      if (meta.current) meta.current.style.opacity = String(f.metaOpacity);
      navHeroBridge.publish({ progress: f.eased, heroBottom: r.bottom, panelTop: f.panelTop });
    };
  });

  // Leaving the page (client navigation): return the nav to its normal state.
  useEffect(() => () => navHeroBridge.publish(NAV_HERO_RESET), []);
}

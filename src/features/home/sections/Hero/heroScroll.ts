import { BREAKPOINTS, HERO } from "@/lib/constants";
import { clamp, easeOutCubic, lerp } from "@/lib/math";

/** Layout measurements taken in the read phase of a frame. */
export type HeroMeasure = {
  heroTop: number;
  heroHeight: number;
  heroBottom: number;
  stageTop: number;
  stageWidth: number;
  stageHeight: number;
  viewportWidth: number;
  viewportHeight: number;
};

export type HeroFrame = {
  /** Raw scroll progress through the hero, 0–1 */
  progress: number;
  /** Eased progress (cubic ease-out) — drives the panel and the nav */
  eased: number;
  /** Panel inset in % of the stage: [top, right/left, bottom] */
  inset: readonly [number, number, number];
  /** Offset that keeps the white headline copy aligned with the real headline (px) */
  cloneLeft: number;
  cloneTop: number;
  metaOpacity: number;
  /** Viewport y of the panel's top edge (px) */
  panelTop: number;
};

/**
 * The prototype's hero update(), as a pure function. Positions are derived from the
 * inset percentages instead of reading the panel back (no forced reflow mid-frame).
 */
export function computeHeroFrame(m: HeroMeasure): HeroFrame {
  const travel = m.heroHeight - m.viewportHeight;
  const progress = travel > 0 ? clamp(-m.heroTop / travel) : 0;
  const eased = easeOutCubic(progress);

  const rest = m.viewportWidth < BREAKPOINTS.heroMobile ? HERO.insetMobile : HERO.insetDesktop;
  const top = lerp(rest[0], 0, eased);
  const side = lerp(rest[1], 0, eased);
  const bottom = lerp(rest[2], 0, eased);

  const left = (m.stageWidth * side) / 100;
  const panelOffsetTop = (m.stageHeight * top) / 100;

  return {
    progress,
    eased,
    inset: [top, side, bottom],
    cloneLeft: -left,
    cloneTop: -panelOffsetTop,
    metaOpacity: Math.max(0, 1 - progress * 3),
    panelTop: m.stageTop + panelOffsetTop,
  };
}

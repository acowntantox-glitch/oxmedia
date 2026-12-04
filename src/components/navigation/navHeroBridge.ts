/**
 * Lets the hero drive the nav's "melt into the reel" state without React re-renders.
 * The hero publishes raw geometry once per frame (in its write phase); the nav turns it into
 * its own state using its own height — nav-specific rules stay in the nav.
 */

export type NavHeroState = {
  /** 0–1: eased growth of the hero panel. */
  progress: number;
  /** Viewport y of the hero section's bottom edge (px). */
  heroBottom: number;
  /** Viewport y of the hero panel's top edge (px). */
  panelTop: number;
};

/** Published when there is no hero on the page. */
export const NAV_HERO_RESET: NavHeroState = { progress: 0, heroBottom: -Infinity, panelTop: Infinity };

let listener: ((state: NavHeroState) => void) | null = null;
let last: NavHeroState = NAV_HERO_RESET;

export const navHeroBridge = {
  publish(state: NavHeroState) {
    last = state;
    listener?.(state);
  },
  /** Subscribes and immediately replays the latest state (mount order doesn't matter). */
  subscribe(fn: (state: NavHeroState) => void) {
    listener = fn;
    fn(last);
    return () => {
      if (listener === fn) listener = null;
    };
  },
};

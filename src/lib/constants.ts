/** Shared runtime constants (timings and thresholds taken from the prototype script). */

export const STORAGE_KEYS = {
  splashSeen: "oxSplash",
} as const;

/** Classes set on <html> by BootScript before first paint. */
export const HTML_FLAGS = {
  js: "js",
  /** Splash was already shown this session, or motion is reduced: skip it. */
  noSplash: "no-splash",
} as const;

export const SPLASH = {
  /** ms until the blue cover wipes upward */
  outAt: 1700,
  /** ms until it is removed from the DOM */
  removeAt: 2800,
} as const;

export const HERO = {
  /** headline entrance delay when the splash is playing / skipped (ms) */
  playAfterSplash: 1850,
  playWithoutSplash: 150,
  /** "ignore." scramble starts this long after the entrance (ms) */
  scrambleDelay: 650,
  scrambleFrames: 22,
  scrambleFrameMs: 45,
  /** panel inset at rest, in % [top, sides, bottom]; desktop and < 700px */
  insetDesktop: [18, 16, 22] as const,
  insetMobile: [22, 5, 34] as const,
} as const;

/** Prototype breakpoints (max-width, px) that scripts need to know about. */
export const BREAKPOINTS = {
  heroMobile: 700,
  faqStack: 760,
  nav: 900,
} as const;

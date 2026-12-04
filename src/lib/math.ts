export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Cubic ease-out, as used by the prototype's hero: 1 - (1 - p)^3 */
export const easeOutCubic = (p: number) => 1 - Math.pow(1 - p, 3);

/** Glyph pool for the "ignore." scramble (from the prototype). */
export const SCRAMBLE_GLYPHS = "ABCDEFGHJKLMNOPQRSTUVWXYZ#%&*/<>0123456789";

/**
 * Text for one scramble frame: characters lock in left to right (slightly ahead of linear),
 * '.' is always shown, the rest are random glyphs. Returns `target` on the last frame.
 */
export function scrambleFrame(target: string, frame: number, totalFrames: number, random = Math.random): string {
  if (frame >= totalFrames) return target;
  const locked = Math.floor((frame / totalFrames) * target.length * 1.2);
  return [...target]
    .map((c, i) =>
      c === "." || i < locked ? c : SCRAMBLE_GLYPHS[(random() * SCRAMBLE_GLYPHS.length) | 0],
    )
    .join("");
}

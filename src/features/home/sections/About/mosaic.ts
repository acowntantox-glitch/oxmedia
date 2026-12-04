import { OX_HEIGHT, OX_TILE_SIZE, OX_TILES, OX_WIDTH } from "@/components/brand/ox";

/** Scroll window in which the tiles flip, one after another (from the prototype). */
const FLIP_START = 0.25;
const FLIP_STEP = 0.07;
const FLIP_END = 0.85;
/** Pointer radius that flips/lights tiles, as a fraction of the mosaic's width. */
const NEAR_RADIUS = 0.16;

type Box = { left: number; top: number; width: number; height: number };

/** 0 when the mosaic's centre is at the bottom of the viewport, 1 at the top. */
export function mosaicScrollProgress(rect: Box, viewportHeight: number): number {
  return 1 - (rect.top + rect.height / 2) / viewportHeight;
}

/** Which tiles are flipped (X) at a given scroll progress. */
export function tilesFlippedAt(progress: number): boolean[] {
  return OX_TILES.map((_, i) => progress > FLIP_START + i * FLIP_STEP && progress < FLIP_END);
}

/** Which tiles are close enough to the pointer to flip and light up. */
export function tilesNearPointer(x: number, y: number, rect: Box): boolean[] {
  const radius = rect.width * NEAR_RADIUS;
  const half = OX_TILE_SIZE / 2;
  return OX_TILES.map((t) => {
    const cx = rect.left + ((t.x + half) / OX_WIDTH) * rect.width;
    const cy = rect.top + ((t.y + half) / OX_HEIGHT) * rect.height;
    return Math.hypot(x - cx, y - cy) < radius;
  });
}

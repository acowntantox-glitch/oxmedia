/**
 * Geometry of the OX mark. Two tile shapes (tA, tB), 220×220 units each, laid out on a
 * 262-unit grid inside a 744×482 view box. Every OX animation works on these six tiles.
 */

export const OX_VIEWBOX = "0 0 744 482";
export const OX_WIDTH = 744;
export const OX_HEIGHT = 482;
export const OX_TILE_SIZE = 220;

export type OxTileId = "tA" | "tB";
export type OxTile = { id: OxTileId; x: number; y: number };

export const OX_TILE_PATHS: Record<OxTileId, string> = {
  tA: "M132 0H220V88L88 220H0V132Z",
  tB: "M0 0H88L220 132V220H132L0 88Z",
};

export const OX_TILES: readonly OxTile[] = [
  { id: "tA", x: 0, y: 0 },
  { id: "tB", x: 262, y: 0 },
  { id: "tA", x: 524, y: 0 },
  { id: "tB", x: 0, y: 262 },
  { id: "tA", x: 262, y: 262 },
  { id: "tB", x: 524, y: 262 },
];

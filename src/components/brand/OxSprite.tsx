import { OX_TILE_PATHS, OX_TILES, OX_VIEWBOX } from "./ox";

/**
 * Hidden SVG sprite with the two OX tile shapes (#tA, #tB) and the full mark (#ox).
 * Rendered once in the root layout; every OX graphic references it with <use href="#…">.
 */
export function OxSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <path id="tA" d={OX_TILE_PATHS.tA} />
        <path id="tB" d={OX_TILE_PATHS.tB} />
        <symbol id="ox" viewBox={OX_VIEWBOX}>
          {OX_TILES.map((t, i) => (
            <use key={i} href={`#${t.id}`} x={t.x || undefined} y={t.y || undefined} />
          ))}
        </symbol>
      </defs>
    </svg>
  );
}

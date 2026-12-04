import type { SVGProps } from "react";
import { OX_TILES, OX_VIEWBOX } from "./ox";
import type { CSSVars } from "@/types/css";

/** The complete OX mark as a single graphic (uses the #ox sprite symbol). Decorative by default. */
export function OxMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox={OX_VIEWBOX} aria-hidden="true" focusable="false" {...props}>
      <use href="#ox" />
    </svg>
  );
}

type OxTilesProps = {
  /** Class applied to each tile's <use> element (the element the animations target). */
  tileClassName?: string;
  /** Extra inline style per tile. `--i` (the tile index) is always set. */
  tileStyle?: (index: number) => CSSVars;
};

/**
 * The six OX tiles as individual, animatable elements. Place inside an <svg viewBox={OX_VIEWBOX}>
 * (or a <g>). Each tile gets `--i` for staggered animations, like the prototype.
 */
export function OxTiles({ tileClassName, tileStyle }: OxTilesProps) {
  return (
    <>
      {OX_TILES.map((t, i) => (
        <g key={i} transform={`translate(${t.x} ${t.y})`}>
          <use href={`#${t.id}`} className={tileClassName} style={{ "--i": i, ...tileStyle?.(i) } as CSSVars} />
        </g>
      ))}
    </>
  );
}

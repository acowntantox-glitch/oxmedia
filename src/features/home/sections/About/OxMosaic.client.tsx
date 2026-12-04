"use client";

import { useRef } from "react";
import { OX_VIEWBOX } from "@/components/brand/ox";
import { OxTiles } from "@/components/brand/OxMark";
import type { CSSVars } from "@/types/css";
import { useOxMosaic } from "./useOxMosaic";
import styles from "./About.module.css";

/** Large interactive OX mark: tiles flip O↔X on scroll and near the cursor. Decorative. */
export function OxMosaic() {
  const root = useRef<HTMLDivElement>(null);
  const handlers = useOxMosaic(root, { flipped: styles.f!, lit: styles.h! });

  return (
    <div ref={root} className={`${styles.mosaic} rv`} style={{ "--i": 2 } as CSSVars} {...handlers}>
      <svg viewBox={OX_VIEWBOX} aria-hidden="true">
        <OxTiles tileClassName={styles.tl} />
      </svg>
    </div>
  );
}

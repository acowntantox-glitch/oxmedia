"use client";

import { useEffect, useState } from "react";
import { OX_VIEWBOX } from "@/components/brand/ox";
import { OxTiles } from "@/components/brand/OxMark";
import { Wordmark } from "@/components/brand/Logo";
import { HTML_FLAGS, SPLASH } from "@/lib/constants";
import { cn } from "@/lib/cn";
import styles from "./Splash.module.css";

/** Where each tile flies in from (px), in tile order — from the prototype. */
const FROM: ReadonlyArray<readonly [number, number]> = [
  [-260, -180],
  [0, -240],
  [260, -180],
  [-260, 180],
  [0, 240],
  [260, 180],
];

type Phase = "in" | "out" | "gone";

/**
 * Brand intro: the six OX tiles assemble, the wordmark rises, then the blue cover wipes up.
 * Plays once per browser session. BootScript hides it before paint (`html.no-splash`) when it
 * was already seen or the visitor prefers reduced motion; it is then removed straight away.
 */
export function Splash() {
  const [phase, setPhase] = useState<Phase>("in");

  useEffect(() => {
    const skip = document.documentElement.classList.contains(HTML_FLAGS.noSplash);
    const out = setTimeout(() => setPhase("out"), skip ? 0 : SPLASH.outAt);
    const gone = setTimeout(() => setPhase("gone"), skip ? 0 : SPLASH.removeAt);
    return () => {
      clearTimeout(out);
      clearTimeout(gone);
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div className={cn(styles.splash, phase === "out" && styles.out)} aria-hidden="true">
      <div className={styles.box}>
        <svg viewBox={OX_VIEWBOX} fill="#fff">
          <OxTiles
            tileClassName={styles.t}
            tileStyle={(i) => ({ "--x": `${FROM[i]?.[0] ?? 0}px`, "--y": `${FROM[i]?.[1] ?? 0}px` })}
          />
        </svg>
        <Wordmark className={styles.word} />
      </div>
    </div>
  );
}

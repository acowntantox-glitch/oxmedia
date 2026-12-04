import { Fragment } from "react";
import { hero } from "../../data/hero";
import type { CSSVars } from "@/types/css";
import styles from "./Hero.module.css";

/** Split each line into words, numbering words across lines (drives the stagger). */
const lines = (() => {
  let i = 0;
  return hero.lines.map((line) => line.split(" ").map((word) => ({ word, index: i++ })));
})();

/**
 * The hero headline. Rendered twice with identical geometry:
 * - "main": the real <h1>, ink on the page background;
 * - "clone": a white copy inside the blue panel. The panel clips it, so wherever the panel
 *   covers the headline the text appears white — the headline "inverts" as the panel grows.
 * Words are separate inline-blocks for the entrance; the scramble word is tagged `data-scramble`.
 */
export function HeroHeadline({ variant }: { variant: "main" | "clone" }) {
  const Tag = variant === "main" ? "h1" : "div";

  return (
    <Tag className={styles.hl} data-hero-hl="">
      {variant === "main" && <span className="sr-only">{hero.lines.join(" ")}</span>}
      {lines.map((words, l) => (
        <span key={l} className={styles.line} aria-hidden="true">
          {words.map(({ word, index }, k) => {
            const scramble = word === hero.scrambleWord;
            return (
              <Fragment key={index}>
                {k > 0 && " "}
                <span
                  className={scramble ? `${styles.w} ${styles.sc}` : styles.w}
                  style={{ "--i": index } as CSSVars}
                  data-scramble={scramble ? "" : undefined}
                >
                  {word}
                </span>
              </Fragment>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}

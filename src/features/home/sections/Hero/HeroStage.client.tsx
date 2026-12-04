"use client";

import { useRef, type ReactNode } from "react";
import { usePauseWhenOffscreen } from "@/components/motion/usePauseWhenOffscreen";
import { useHeroEntrance } from "./useHeroEntrance";
import { useHeroScroll } from "./useHeroScroll";
import styles from "./Hero.module.css";

type HeroStageProps = {
  /** The real headline (server-rendered) */
  headline: ReactNode;
  /** The white headline copy shown through the panel (server-rendered) */
  cloneHeadline: ReactNode;
  /** Panel artwork (server-rendered) */
  art: ReactNode;
  /** Meta row content (server-rendered) */
  meta: ReactNode;
};

/**
 * Client shell of the hero: owns the elements that move and wires the motion hooks.
 * All content arrives as server-rendered slots, so only the motion logic ships as JS.
 */
export function HeroStage({ headline, cloneHeadline, art, meta }: HeroStageProps) {
  const hero = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const clone = useRef<HTMLDivElement>(null);
  const metaRow = useRef<HTMLDivElement>(null);

  useHeroScroll({ hero, stage, panel, clone, meta: metaRow });
  useHeroEntrance(stage, styles.go!);
  usePauseWhenOffscreen(stage); // tile-flip loop pauses once the hero has scrolled away

  return (
    <section ref={hero} id="hero" className={styles.hero}>
      <div ref={stage} className={styles.stage}>
        {headline}
        <div ref={panel} className={styles.panel}>
          {art}
          <div ref={clone} className={styles.clone} aria-hidden="true">
            {cloneHeadline}
          </div>
        </div>
        <div ref={metaRow} className={styles.hrow}>
          {meta}
        </div>
      </div>
    </section>
  );
}

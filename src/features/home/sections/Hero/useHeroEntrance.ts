"use client";

import { useEffect, type RefObject } from "react";
import { HERO, HTML_FLAGS } from "@/lib/constants";
import { hero } from "../../data/hero";
import { scrambleFrame } from "./scramble";

/**
 * Headline entrance (both the real headline and its white copy, in step):
 * words sharpen in from a blur one by one (`goClass` triggers the CSS transition),
 * then the scramble word cycles through glyphs and locks in.
 * Starts after the splash when it is playing; immediately (no scramble) with reduced motion.
 */
export function useHeroEntrance(root: RefObject<HTMLElement | null>, goClass: string): void {
  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const headlines = el.querySelectorAll<HTMLElement>("[data-hero-hl]");
    const scrambleEls = el.querySelectorAll<HTMLElement>("[data-scramble]");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const splashSkipped = document.documentElement.classList.contains(HTML_FLAGS.noSplash);
    const timers: number[] = [];
    let interval = 0;

    const scramble = () => {
      let frame = 0;
      interval = window.setInterval(() => {
        frame++;
        const text = scrambleFrame(hero.scrambleWord, frame, HERO.scrambleFrames);
        scrambleEls.forEach((s) => (s.textContent = text));
        if (frame >= HERO.scrambleFrames) clearInterval(interval);
      }, HERO.scrambleFrameMs);
    };

    const play = () => {
      headlines.forEach((h) => h.classList.add(goClass));
      if (!reduce) timers.push(window.setTimeout(scramble, HERO.scrambleDelay));
    };

    if (reduce) play();
    else timers.push(window.setTimeout(play, splashSkipped ? HERO.playWithoutSplash : HERO.playAfterSplash));

    return () => {
      timers.forEach(clearTimeout);
      clearInterval(interval);
      scrambleEls.forEach((s) => (s.textContent = hero.scrambleWord));
    };
  }, [root, goClass]);
}

"use client";

import { useRef } from "react";
import { useFrame } from "@/components/motion/useFrame";
import { prefersReducedMotion, useReducedMotion } from "@/components/motion/useMediaQuery";
import { why } from "../../data/why";
import { wordOpacities } from "./wordLighting";
import styles from "./Why.module.css";

type Word = { text: string; highlight: boolean };

const words: Word[] = [
  ...why.statement.before.split(/\s+/).filter(Boolean).map((text) => ({ text, highlight: false })),
  ...why.statement.highlight.split(/\s+/).filter(Boolean).map((text) => ({ text, highlight: true })),
  ...why.statement.after.split(/\s+/).filter(Boolean).map((text) => ({ text, highlight: false })),
];

const fullText = `${why.statement.before}${why.statement.highlight}${why.statement.after}`;

/**
 * The statement that lights up word by word as it scrolls up the viewport.
 * Opacity follows scroll position directly (no transition), so it also dims again when
 * scrolling back. Styles are written imperatively per frame — no React re-renders.
 * Reduced motion: no scroll work; CSS shows every word fully.
 */
export function WhyStatement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const lastKey = useRef("");

  useFrame(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const opacities = wordOpacities(el.getBoundingClientRect().top / innerHeight, words.length); // read
    const key = opacities.join();
    if (key === lastKey.current) return; // nothing changed (e.g. far off-screen)
    lastKey.current = key;
    return () => {
      // write
      el.querySelectorAll<HTMLElement>("[data-word]").forEach((w, i) => {
        w.style.opacity = String(opacities[i]);
      });
    };
  }, !reduce);

  return (
    <p ref={ref} className={styles.big}>
      <span className="sr-only">{fullText}</span>
      {words.map((w, i) => (
        <span key={i} className={w.highlight ? `${styles.w} ${styles.hi}` : styles.w} data-word="" aria-hidden="true">
          {w.text}{" "}
        </span>
      ))}
    </p>
  );
}

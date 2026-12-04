"use client";

import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { OxMark } from "@/components/brand/OxMark";
import { prefersReducedMotion } from "@/components/motion/useMediaQuery";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { BREAKPOINTS } from "@/lib/constants";
import { cn } from "@/lib/cn";
import type { CSSVars } from "@/types/css";
import type { Faq } from "../../types";
import { faqCounter } from "./hoverBands";
import { useHoverBands } from "./useHoverBands";
import styles from "./Faq.module.css";

type FaqTabsProps = {
  faqs: readonly Faq[];
  cta: { label: string; href: string };
};

const tabId = (i: number) => `faq-tab-${i}`;
const PANEL_ID = "faq-panel";

/** Keyboard moves (prototype): arrows wrap, Home/End jump. */
function nextIndex(key: string, current: number, count: number): number | null {
  if (key === "Home") return 0;
  if (key === "End") return count - 1;
  const step = ({ ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 } as Record<string, number>)[key];
  return step === undefined ? null : (current + step + count) % count;
}

/**
 * Split-view FAQ (prototype): a vertical tablist with a sliding marker, and one blue answer
 * panel (sticky on desktop). Questions are chosen by click/tap, keyboard, or mouse "hover bands".
 * All answers sit stacked in one grid cell — only the active one is visible — so the panel keeps
 * the height of the longest answer at every width without measuring.
 */
export function FaqTabs({ faqs, cta }: FaqTabsProps) {
  const [current, setCurrent] = useState(0);
  /** No entrance animation for the initially selected answer (prototype). */
  const [animate, setAnimate] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const show = (i: number) => {
    if (i === current) return;
    setAnimate(true);
    setCurrent(i);
  };

  const forgetPointer = useHoverBands(listRef, show);

  // Sliding marker: match the selected question's position and height (also on resize / font load).
  useLayoutEffect(() => {
    const list = listRef.current;
    const bar = barRef.current;
    if (!list || !bar) return;
    const mark = () => {
      const tab = list.querySelectorAll<HTMLElement>('[role="tab"]')[current];
      if (!tab) return;
      bar.style.height = `${tab.offsetHeight}px`;
      bar.style.transform = `translateY(${tab.offsetTop}px)`;
    };
    mark();
    const ro = new ResizeObserver(mark);
    ro.observe(list);
    return () => ro.disconnect();
  }, [current]);

  const onClick = (i: number) => {
    if (i === current) return;
    show(i);
    // Stacked layout: bring the answer into view if it is below the screen.
    const panel = panelRef.current;
    if (panel && innerWidth <= BREAKPOINTS.faqStack && panel.getBoundingClientRect().bottom > innerHeight) {
      // The page is about to move under a still mouse: don't let hover bands re-select.
      forgetPointer();
      panel.scrollIntoView({ block: "nearest", behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = nextIndex(e.key, current, faqs.length);
    if (i === null) return;
    e.preventDefault();
    listRef.current?.querySelectorAll<HTMLElement>('[role="tab"]')[i]?.focus();
    show(i);
  };

  return (
    <div className={`${styles.fq} rv`} style={{ "--i": 2 } as CSSVars}>
      <div
        ref={listRef}
        className={styles.list}
        role="tablist"
        aria-label="Frequently asked questions"
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
      >
        <span ref={barRef} className={styles.bar} aria-hidden="true" />
        {faqs.map((faq, i) => (
          <button
            key={faq.question}
            type="button"
            role="tab"
            id={tabId(i)}
            className={styles.q}
            aria-selected={i === current}
            aria-controls={PANEL_ID}
            tabIndex={i === current ? 0 : -1}
            onClick={() => onClick(i)}
          >
            {faq.question}
          </button>
        ))}
      </div>

      <div ref={panelRef} id={PANEL_ID} className={styles.pn} role="tabpanel" aria-labelledby={tabId(current)}>
        <OxMark className={styles.wm} style={{ transform: `rotate(${current * 90}deg)` }} />
        <div className={styles.answers}>
          {faqs.map((faq, i) => {
            const active = i === current;
            return (
              <div
                key={faq.question}
                className={cn(styles.answer, active ? styles.active : styles.idle, active && animate && styles.in)}
                aria-hidden={!active}
              >
                <span className={styles.k}>{faqCounter(i, faqs.length)}</span>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </div>
            );
          })}
        </div>
        <ButtonLink href={cta.href} variant="white" className={styles.cta}>
          {cta.label}
        </ButtonLink>
      </div>
    </div>
  );
}

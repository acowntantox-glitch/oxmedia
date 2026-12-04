"use client";

import { useEffect } from "react";

/** Attribute set on a `.rv` element once it has been revealed (see components.css). */
export const REVEALED_ATTR = "data-revealed";

/**
 * Scroll reveal for every `.rv` element on the page: marks it revealed the first time it
 * enters the viewport, then stops watching it. One observer for the whole page.
 *
 * Place it as the LAST child of each page's content, not in the root layout: its effect must
 * run after that content has hydrated. Revealing earlier (e.g. after a reload part-way down the
 * page) changes the DOM before React hydrates it, which causes hydration mismatches and can leave
 * content hidden. It also marks elements with a data attribute rather than a class, so a later
 * React update to an element's className can never un-reveal it.
 */
export function RevealObserver() {
  useEffect(() => {
    const pending = document.querySelectorAll<HTMLElement>(`.rv:not([${REVEALED_ATTR}])`);
    const reveal = (el: Element) => el.setAttribute(REVEALED_ATTR, "");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce || !("IntersectionObserver" in window)) {
      pending.forEach(reveal);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          reveal(entry.target);
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    pending.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}

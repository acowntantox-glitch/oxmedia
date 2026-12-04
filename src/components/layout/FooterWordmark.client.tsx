"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { OxMark } from "@/components/brand/OxMark";
import { siteConfig } from "@/config/site";
import styles from "./SiteFooter.module.css";

/** Fraction of the wordmark that must be visible before it rises (prototype). */
const THRESHOLD = 0.3;

/**
 * Large OX mark + "media" wordmark that rise into view (and sink again when scrolled away),
 * as in the prototype. Visible state is the `data-in` attribute, set only after hydration.
 * Reduced motion or no IntersectionObserver: shown at once. Without JS: shown (CSS).
 */
export function FooterWordmark() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = (on: boolean) => el.toggleAttribute("data-in", on);

    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      show(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => show(entry?.isIntersecting ?? false), { threshold: THRESHOLD });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={styles.wm} role="img" aria-label={siteConfig.name}>
      <OxMark />
      {/* Eager: ~20 KB, and it is the largest image whenever a visitor lands at the bottom
          (e.g. /#contact). The prototype embedded it inline, so it was always loaded. */}
      <Image src="/brand/wordmark-white.png" width={900} height={224} alt="" sizes="72vw" loading="eager" />
    </div>
  );
}

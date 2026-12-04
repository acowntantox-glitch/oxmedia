import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { CSSVars } from "@/types/css";
import styles from "./Marquee.module.css";

type MarqueeProps = {
  /** One run of items. It is rendered twice so the loop is seamless. */
  children: ReactNode;
  /** Seconds for one full run to pass (prototype: 46s services, 40s/48s clients). */
  duration: number;
  /** Drift left→right instead of right→left. */
  reverse?: boolean;
  className?: string;
};

/**
 * Infinite horizontal marquee — pure CSS, no client JavaScript.
 * The track holds two identical runs and slides by exactly one run (translateX(-50%)), then
 * repeats, so there is no visible seam. Each item must carry its own trailing spacing.
 * The visual track is decorative (aria-hidden): give screen readers the content separately.
 * Add `data-marquee-pause` to a container to pause every marquee inside it on hover.
 * Reduced motion: the global rule in base.css stops the animation (static first run).
 */
export function Marquee({ children, duration, reverse = false, className }: MarqueeProps) {
  return (
    <div
      className={cn(styles.track, reverse && styles.reverse, className)}
      style={{ "--marquee-duration": `${duration}s` } as CSSVars}
      aria-hidden="true"
    >
      <div className={styles.run}>{children}</div>
      <div className={styles.run}>{children}</div>
    </div>
  );
}

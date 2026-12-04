"use client";

import { useEffect, useId, useRef, useSyncExternalStore } from "react";
import { usePauseWhenOffscreen } from "@/components/motion/usePauseWhenOffscreen";
import { InlineScript } from "@/components/ui/InlineScript";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";
import type { CSSVars } from "@/types/css";
import { contactCopy } from "../data";
import styles from "./Contact.module.css";

const FORMAT = { timeZone: siteConfig.contact.timeZone, hour: "2-digit", minute: "2-digit" } as const;
const PLACEHOLDER = "--:--";

/** The Dubai time formatter, or null if this browser can't format that time zone (cached). */
let cachedFormatter: Intl.DateTimeFormat | null | undefined;
function dubaiFormatter(): Intl.DateTimeFormat | null {
  if (cachedFormatter === undefined) {
    try {
      cachedFormatter = new Intl.DateTimeFormat("en-GB", FORMAT);
    } catch {
      cachedFormatter = null;
    }
  }
  return cachedFormatter;
}

const noSubscribe = () => () => {};

/**
 * "It’s 14:05 in Dubai right now" with a pulsing live dot (prototype).
 * - The server renders "--:--"; an inline script fills in the real time before first paint, and
 *   the element is excluded from hydration comparison, so there is no flash and no mismatch.
 * - Updates exactly on each minute boundary (prototype: every 15s, so up to 15s late) and when the
 *   tab becomes visible again. Text is written directly — no re-render per tick.
 * - If the browser can't format the Dubai time zone, the clock hides itself (prototype).
 */
export function DubaiClock() {
  const id = useId();
  const timeRef = useRef<HTMLElement>(null);
  const rootRef = useRef<HTMLParagraphElement>(null);
  const supported = useSyncExternalStore(noSubscribe, () => dubaiFormatter() !== null, () => true);
  usePauseWhenOffscreen(rootRef); // the live-dot pulse pauses while the clock is off-screen

  useEffect(() => {
    const formatter = dubaiFormatter();
    if (!formatter) return;

    let timer = 0;
    const tick = () => {
      if (timeRef.current) timeRef.current.textContent = formatter.format(new Date());
      clearTimeout(timer);
      timer = window.setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50); // just past the next minute
    };
    const onVisible = () => {
      if (document.visibilityState === "visible") tick();
    };

    tick();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  return (
    <p ref={rootRef} className={cn(styles.clock, "rv")} style={{ "--i": 5 } as CSSVars} hidden={!supported}>
      <i aria-hidden="true" />
      <span>
        {contactCopy.clock.before}
        <b id={id} ref={timeRef} suppressHydrationWarning>
          {PLACEHOLDER}
        </b>
        {contactCopy.clock.after}
      </span>
      <InlineScript
        html={`(function(){try{var e=document.getElementById(${JSON.stringify(id)});if(e)e.textContent=new Intl.DateTimeFormat("en-GB",${JSON.stringify(FORMAT)}).format(new Date())}catch(x){}})()`}
      />
    </p>
  );
}

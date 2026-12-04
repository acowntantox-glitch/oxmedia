import { cn } from "@/lib/cn";

/**
 * OX Media logo lockup, drawn as a CSS mask so it takes `currentColor` (blue, white, …).
 * Decorative: give the surrounding link an accessible name.
 */
export function Logo({ className }: { className?: string }) {
  return <span className={cn("logo", className)} aria-hidden="true" />;
}

/** "media" wordmark, also a currentColor mask. */
export function Wordmark({ className }: { className?: string }) {
  return <span className={cn("word", className)} aria-hidden="true" />;
}

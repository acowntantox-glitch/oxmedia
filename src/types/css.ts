import type { CSSProperties } from "react";

/** Inline style object that also accepts CSS custom properties, e.g. `{ "--i": 2 }`. */
export type CSSVars = CSSProperties & { [key: `--${string}`]: string | number };

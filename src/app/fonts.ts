import { Inter, Sora } from "next/font/google";

/**
 * Self-hosted via next/font (no runtime request to Google, no layout shift).
 * Both are variable fonts, so every weight the prototype uses is available —
 * including Inter 700, which the prototype used but never loaded.
 */
export const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

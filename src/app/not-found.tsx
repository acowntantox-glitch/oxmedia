import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="top" className="band" style={{ minHeight: "100svh", display: "grid", alignContent: "center" }}>
      <div className="wrap">
        <p className="mute">404</p>
        <h1 style={{ fontSize: "clamp(44px, 7.6vw, 128px)", fontWeight: 700, letterSpacing: "-.055em", lineHeight: 0.92, margin: "16px 0 32px" }}>
          This page doesn’t exist.
        </h1>
        <ButtonLink href="/">Back to home</ButtonLink>
      </div>
    </main>
  );
}

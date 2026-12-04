import Image from "next/image";
import { cn } from "@/lib/cn";
import type { ClientLogo as ClientLogoData } from "../../data/clients";
import { PlaceholderGlyph } from "./PlaceholderGlyph";
import styles from "./Clients.module.css";

/** Accessible name of a logo; placeholders say so explicitly. */
export function clientLogoLabel(logo: ClientLogoData, index: number): string {
  return logo.kind === "image" ? logo.name : `Client logo ${String(index + 1).padStart(2, "0")} (placeholder)`;
}

/**
 * One logo tile's content. Placeholders reproduce the prototype's typographic stand-ins;
 * real logos (kind "image") render the supplied artwork. Decorative here — the section
 * gives screen readers the list once.
 */
export function ClientLogo({ logo }: { logo: ClientLogoData }) {
  if (logo.kind === "image") {
    return <Image className={styles.img} src={logo.src} alt="" width={logo.width} height={logo.height} />;
  }

  return (
    <span className={cn(styles.lg, logo.style && styles[logo.style])}>
      {logo.glyph !== null && <PlaceholderGlyph index={logo.glyph} />}
      <span>
        {logo.name}
        {logo.sub && <small>{logo.sub}</small>}
      </span>
    </span>
  );
}

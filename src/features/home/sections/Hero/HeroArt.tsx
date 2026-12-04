import { OxTiles } from "@/components/brand/OxMark";
import styles from "./Hero.module.css";

/**
 * Artwork inside the blue reel panel: radial glow, a faint pattern of mini OX tiles,
 * and a large translucent OX mark whose tiles flip O↔X in a loop.
 * It fills the panel (slice), so it scales up as the panel grows — as in the prototype.
 *
 * Showreel: when the video is ready, render instead
 * <video src="…" autoPlay muted loop playsInline style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}} />
 */
export function HeroArt() {
  return (
    <svg className={styles.art} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="hero-glow" cx="70%" cy="20%" r="80%">
          {/* SVG presentation attributes can't resolve var(); values mirror --glow-1/2/3 in tokens.css */}
          <stop offset="0" stopColor="#3D4BEA" />
          <stop offset=".55" stopColor="#1926B2" />
          <stop offset="1" stopColor="#0E1680" />
        </radialGradient>
        <pattern id="hero-mini" width="64" height="64" patternUnits="userSpaceOnUse">
          <use href="#tA" transform="scale(.06)" fill="rgba(255,255,255,.07)" />
        </pattern>
      </defs>
      <rect width="1600" height="900" fill="url(#hero-glow)" />
      <rect width="1600" height="900" fill="url(#hero-mini)" />
      <g fill="#fff" fillOpacity=".16" transform="translate(428 150)">
        <OxTiles tileClassName={styles.ft} />
      </g>
    </svg>
  );
}

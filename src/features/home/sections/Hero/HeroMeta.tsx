import { hero } from "../../data/hero";
import styles from "./Hero.module.css";

/** Bottom row: positioning line + service tags (tags hidden under 700px). */
export function HeroMeta() {
  return (
    <>
      <span className="mute">{hero.meta}</span>
      <div className={styles.keys}>
        {hero.keys.map((key) => (
          <span key={key}>{key}</span>
        ))}
      </div>
    </>
  );
}

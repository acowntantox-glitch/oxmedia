import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { CSSVars } from "@/types/css";
import { about } from "../../data/about";
import { OxMosaic } from "./OxMosaic.client";
import styles from "./About.module.css";

const stagger = (i: number) => ({ "--i": i }) as CSSVars;

/**
 * About OX: statement, mission and vision beside a large interactive OX mark,
 * on a blueprint grid marked with Dubai's coordinates.
 * Server component; only the mosaic is client-side.
 */
export function AboutSection() {
  return (
    <section id="about" className={`band ${styles.bp}`}>
      <span className={`${styles.tick} ${styles.tickStart}`} aria-hidden="true">
        {about.coordinates.lat}
      </span>
      <span className={`${styles.tick} ${styles.tickEnd}`} aria-hidden="true">
        {about.coordinates.lng}
      </span>

      <div className="wrap">
        <SectionLabel start={about.label.start} end={about.label.end} />
        <div className={styles.about}>
          <div>
            <p className={`${styles.lead} rv`}>
              {about.lead.before}
              <em>{about.lead.highlight}</em>
              {about.lead.after}
            </p>
            <div className={styles.mv}>
              <div className="rv" style={stagger(1)}>
                <b>Mission</b>
                <p className="mute">{about.mission}</p>
              </div>
              <div className="rv" style={stagger(2)}>
                <b>Vision</b>
                <p className="mute">{about.vision}</p>
              </div>
            </div>
            <ButtonLink href={about.cta.href} className={`${styles.cta} rv`} style={stagger(3)}>
              {about.cta.label}
            </ButtonLink>
          </div>
          <OxMosaic />
        </div>
      </div>
    </section>
  );
}

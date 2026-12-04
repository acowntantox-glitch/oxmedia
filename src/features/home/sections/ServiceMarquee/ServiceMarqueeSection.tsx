import { OxMark } from "@/components/brand/OxMark";
import { Marquee } from "@/components/ui/Marquee";
import { services } from "../../data/services";
import styles from "./ServiceMarquee.module.css";

/** Prototype loop length for one run of the 13 services. */
const DURATION_S = 46;

/**
 * Blue strip of services scrolling right→left, separated by small OX marks; pauses on hover.
 * Server-rendered and CSS-only. Screen readers get the services once as a list,
 * since the moving copy is decorative and duplicated.
 */
export function ServiceMarqueeSection() {
  return (
    <div className={styles.mq} data-marquee-pause="">
      <ul className="sr-only" aria-label="Our services">
        {services.map((service) => (
          <li key={service}>{service}</li>
        ))}
      </ul>
      <Marquee duration={DURATION_S}>
        {services.map((service) => (
          <span key={service} className={styles.item}>
            {service}
            <OxMark className={styles.mark} fill="currentColor" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}

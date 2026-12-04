import { SectionLabel } from "@/components/ui/SectionLabel";
import type { CSSVars } from "@/types/css";
import { why, whyPoints } from "../../data/why";
import { WhyStatement } from "./WhyStatement.client";
import styles from "./Why.module.css";

/**
 * Why OX: brand-blue band with a statement that lights up word by word on scroll,
 * and three supporting points. Server component; only the statement is client-side.
 */
export function WhySection() {
  return (
    <section id="why" className={`band ${styles.why}`}>
      <div className="wrap">
        <SectionLabel className={styles.label} start={<h2 className={styles.labelHeading}>{why.heading}</h2>} />
        <WhyStatement />
        <div className={styles.cols3}>
          {whyPoints.map((point, i) => (
            <div key={point.title} className="rv" style={{ "--i": i } as CSSVars}>
              <h3>{point.title}</h3>
              <p className={styles.mute}>{point.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

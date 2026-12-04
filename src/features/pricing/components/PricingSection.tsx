import { SectionLabel } from "@/components/ui/SectionLabel";
import type { CSSVars } from "@/types/css";
import { addOnsNote, pricingIntro } from "../data";
import { PricingPlans } from "./PricingPlans.client";
import styles from "./Pricing.module.css";

const stagger = (i: number) => ({ "--i": i }) as CSSVars;

/**
 * Pricing page body: intro and the monthly plan cards (with term switch).
 * Server component; only the plans are client-side.
 */
export function PricingSection() {
  return (
    <section className={`band ${styles.top}`} aria-labelledby="pricing-title">
      <div className="wrap">
        <SectionLabel start={pricingIntro.label.start} end={pricingIntro.label.end} />
        <div className={styles.head}>
          <h1 id="pricing-title" className="rv">
            {pricingIntro.title[0]}
            <br />
            {pricingIntro.title[1]}
          </h1>
          <p className="rv" style={stagger(1)}>
            {pricingIntro.body}
          </p>
        </div>
        <PricingPlans />
        <p className={`${styles.addons} mute rv`}>{addOnsNote}</p>
      </div>
    </section>
  );
}

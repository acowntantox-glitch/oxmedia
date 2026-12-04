import { SectionLabel } from "@/components/ui/SectionLabel";
import { agencies, agenciesIntro } from "../../data/agencies";
import { AgencyAccordion } from "./AgencyAccordion.client";
import styles from "./Agencies.module.css";

/** Our agencies: intro heading + the six-agency accordion (one open at a time). */
export function AgenciesSection() {
  const [line1, line2] = agenciesIntro.title;

  return (
    <section id="agencies" className={`band ${styles.ag}`}>
      <div className="wrap">
        <SectionLabel start={agenciesIntro.label.start} end={agenciesIntro.label.end} />
        <div className={`${styles.head} rv`}>
          <h2>
            {line1}
            <br />
            {line2}
          </h2>
          <p>{agenciesIntro.body}</p>
        </div>
        <AgencyAccordion agencies={agencies} />
      </div>
    </section>
  );
}

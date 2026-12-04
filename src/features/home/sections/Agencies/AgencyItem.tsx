import { OxMark } from "@/components/brand/OxMark";
import { SmartLink } from "@/components/ui/SmartLink";
import { cn } from "@/lib/cn";
import type { Agency } from "../../types";
import { agencyAnchor } from "../../data/agencies";
import styles from "./Agencies.module.css";

type AgencyItemProps = {
  agency: Agency;
  index: number;
  open: boolean;
  onToggle: () => void;
};

const panelId = (slug: string) => `agp-${slug}`;

/**
 * One agency row: number, OX + name, tagline, services and a +/− button; the panel below
 * expands with the full description and a link. The whole row is clickable (as in the
 * prototype); the button is the keyboard and screen-reader control. A closed panel is
 * `inert`, so its link can't be tabbed to and its text isn't read while hidden.
 */
export function AgencyItem({ agency, index, open, onToggle }: AgencyItemProps) {
  const { slug, name, tagline, services, body } = agency;

  return (
    <article className={cn(styles.it, open && styles.open)} id={agencyAnchor(slug)}>
      <div className={styles.row} onClick={onToggle}>
        <span className={styles.n}>0{index + 1}</span>
        <div>
          <h3 className={styles.nm} aria-label={`OX ${name}`}>
            <OxMark />
            <span aria-hidden="true">{name.toUpperCase()}</span>
          </h3>
          <p className={styles.tg}>{tagline}</p>
        </div>
        <p className={styles.sv}>{services}</p>
        <button
          type="button"
          className={styles.bt}
          aria-expanded={open}
          aria-controls={panelId(slug)}
          aria-label={`Learn more about OX ${name}`}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14" />
            <path className={styles.v} d="M12 5v14" />
          </svg>
        </button>
      </div>
      <div className={styles.pn} id={panelId(slug)} role="region" aria-label={`OX ${name}`} inert={!open}>
        <div>
          <div className={styles.in}>
            <div>
              <p>{body}</p>
              <SmartLink className={styles.go} href="/#contact">
                Explore capabilities{" "}
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 17 17 7M7 7h10v10" />
                </svg>
              </SmartLink>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

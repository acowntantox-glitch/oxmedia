import { Marquee } from "@/components/ui/Marquee";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { CSSVars } from "@/types/css";
import { clientLogos, clientsIntro, placeholderLogos, type ClientLogo as ClientLogoData } from "../../data/clients";
import { ClientLogo, clientLogoLabel } from "./ClientLogo";
import styles from "./Clients.module.css";

/** Prototype loop lengths: top row drifts left in 40s, bottom row drifts right in 48s. */
const TOP_ROW_S = 40;
const BOTTOM_ROW_S = 48;

/**
 * Clients: intro + two rows of logo tiles drifting in opposite directions, edges faded,
 * paused on hover. Server-rendered and CSS-only.
 *
 * Real logos are used as soon as `clientLogos` has entries; until then the prototype's
 * placeholders are shown, and the whole section is development-only (siteConfig.features.clients).
 */
export function ClientsSection() {
  const logos: readonly ClientLogoData[] = clientLogos.length > 0 ? clientLogos : placeholderLogos;
  const half = Math.ceil(logos.length / 2);
  const rows = [logos.slice(0, half), logos.slice(half)] as const;

  const tiles = (row: readonly ClientLogoData[]) =>
    row.map((logo, i) => (
      <div key={i} className={styles.tile}>
        <ClientLogo logo={logo} />
      </div>
    ));

  return (
    <section id="clients" className={`band ${styles.cl}`}>
      <div className="wrap">
        <SectionLabel start={clientsIntro.label.start} end={clientsIntro.label.end} />
        <SectionIntro title={clientsIntro.title} body={clientsIntro.body} />
        <div className={`${styles.mq} rv`} style={{ "--i": 1 } as CSSVars} data-marquee-pause="">
          <ul className="sr-only" aria-label="Client logos">
            {logos.map((logo, i) => (
              <li key={i}>{clientLogoLabel(logo, i)}</li>
            ))}
          </ul>
          <Marquee duration={TOP_ROW_S}>{tiles(rows[0])}</Marquee>
          <Marquee duration={BOTTOM_ROW_S} reverse>
            {tiles(rows[1])}
          </Marquee>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useSyncExternalStore } from "react";
import type { CSSVars } from "@/types/css";
import type { Agency } from "../../types";
import { agencyStore } from "./agencyStore";
import { AgencyItem } from "./AgencyItem";
import styles from "./Agencies.module.css";

/** The agency list: one row open at a time, all closed initially. */
export function AgencyAccordion({ agencies }: { agencies: readonly Agency[] }) {
  const openSlug = useSyncExternalStore(agencyStore.subscribe, agencyStore.get, agencyStore.getServer);

  return (
    <div className={styles.list}>
      {agencies.map((agency, i) => (
        <div key={agency.slug} className="rv" style={{ "--i": i } as CSSVars}>
          <AgencyItem
            agency={agency}
            index={i}
            open={openSlug === agency.slug}
            onToggle={() => agencyStore.toggle(agency.slug)}
          />
        </div>
      ))}
    </div>
  );
}

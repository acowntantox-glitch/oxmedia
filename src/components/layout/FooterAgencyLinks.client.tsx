"use client";

import { SmartLink } from "@/components/ui/SmartLink";
import { agencies, agencyAnchor } from "@/features/home/data/agencies";
import { openAgency } from "@/features/home/sections/Agencies/agencyStore";
import styles from "./SiteFooter.module.css";

/**
 * Footer agency links (prototype): jump to the agency on the homepage and open its row if it is
 * closed (an open row stays open). Works from any page: the row opens once the homepage renders.
 */
export function FooterAgencyLinks() {
  return (
    <ul className={styles.list}>
      {agencies.map((a) => (
        <li key={a.slug}>
          <SmartLink className="ln" href={`/#${agencyAnchor(a.slug)}`} onClick={() => openAgency(a.slug)}>
            {a.name}
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}

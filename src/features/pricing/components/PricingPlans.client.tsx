"use client";

import { useState } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { cn } from "@/lib/cn";
import type { CSSVars } from "@/types/css";
import { featuredTag, formatAed, planCta, plans, termDiscount, termOptions } from "../data";
import styles from "./Pricing.module.css";

type Term = "monthly" | "sixMonths";

/** Monthly price for the chosen term. */
const priceFor = (price: number, term: Term) => (term === "sixMonths" ? Math.round(price * (1 - termDiscount)) : price);

/**
 * Term switch (monthly / 6-month) and the three plan cards, the featured one in OX blue.
 * Client component only because the switch changes the prices shown.
 */
export function PricingPlans() {
  const [term, setTerm] = useState<Term>("monthly");

  return (
    <>
      <div className={`${styles.toggle} rv`} role="group" aria-label="Billing term">
        {(Object.keys(termOptions) as Term[]).map((t) => (
          <button key={t} type="button" aria-pressed={term === t} onClick={() => setTerm(t)}>
            {termOptions[t].label}
          </button>
        ))}
      </div>

      <div className={styles.plans}>
        {plans.map((plan, i) => (
          <article
            key={plan.name}
            className={cn(styles.plan, plan.featured && `blue ${styles.featured}`, "rv")}
            style={{ "--i": i } as CSSVars}
          >
            {plan.featured && <span className={styles.tag}>{featuredTag}</span>}
            <h2 className={styles.name}>{plan.name}</h2>
            <p className={styles.audience}>{plan.audience}</p>
            <p className={styles.price}>
              <span className={styles.amount}>
                {formatAed(priceFor(plan.price, term))}
                {plan.plus && "+"}
              </span>{" "}
              <small>/ month</small>
            </p>
            <p className={styles.term} aria-live="polite">
              {term === "sixMonths" ? `6-month term. Monthly: ${formatAed(plan.price)}` : termOptions.monthly.note}
            </p>
            <ul className={styles.features}>
              {plan.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <ButtonLink
              href={planCta.href}
              variant={plan.featured ? "white" : "ghost"}
              className={styles.cta}
              aria-label={`${planCta.label}: ${plan.name} plan`}
            >
              {planCta.label}
            </ButtonLink>
          </article>
        ))}
      </div>
    </>
  );
}

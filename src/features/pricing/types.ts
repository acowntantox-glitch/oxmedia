export type Plan = {
  name: string;
  /** Who the plan is for, one sentence. */
  audience: string;
  /** Monthly price in AED, excluding VAT. */
  price: number;
  /** Shown as "AED 18,000+": the price is a starting point. */
  plus?: boolean;
  /** The highlighted plan. */
  featured?: boolean;
  features: readonly string[];
};


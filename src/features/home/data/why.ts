import type { WhyPoint } from "../types";

export const why = {
  heading: "The advantage of one team",
  /** Statement revealed word by word on scroll; `highlight` renders in periwinkle. */
  statement: { before: "One team, ", highlight: "strategy to screen.", after: " Built for this market." },
} as const;

export const whyPoints: readonly WhyPoint[] = [
  {
    title: "Integrated",
    body: "Strategists, creatives and performance marketers work as one team, so nothing gets lost between agencies.",
  },
  {
    title: "Made for the UAE",
    body: "Strategies built for the local market, for clients across the Emirates and international brands entering it.",
  },
  {
    title: "Fast where it counts",
    body: "Paid campaigns can show results in the first week. Organic social typically gains traction in 60–90 days.",
  },
];

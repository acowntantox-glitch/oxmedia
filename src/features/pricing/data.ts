import type { Plan } from "./types";

/** Pricing page copy. Plans and prices approved by OX Media (December 2026). */
export const pricingIntro = {
  label: { start: "Pricing", end: "Prices in AED" },
  title: ["Plans that grow", "with you."],
  body: "Three monthly plans for brands at every stage. Prices exclude 5% VAT. Ad spend is paid directly to the platforms.",
} as const;

/** 6-month term discount on every monthly plan. */
export const termDiscount = 0.1;

export const termOptions = {
  monthly: { label: "Monthly", note: "No minimum term" },
  sixMonths: { label: "6-month term, save 10%" },
} as const;

export const featuredTag = "Most chosen";

export const plans: readonly Plan[] = [
  {
    name: "Launch",
    audience: "For new and small brands that need a steady presence.",
    price: 4500,
    features: [
      "2 social platforms",
      "12 posts a month, including 4 reels",
      "Content calendar and captions (English)",
      "Community management, business hours",
      "Paid social management, up to AED 5,000 ad spend",
      "Monthly report",
    ],
  },
  {
    name: "Growth",
    audience: "For brands ready to grow leads and sales.",
    price: 9500,
    featured: true,
    features: [
      "3 social platforms",
      "20 posts a month, including 8 reels",
      "1 photo and video shoot day a month",
      "Bilingual content (English and Arabic)",
      "Paid social and Google Ads, up to AED 20,000 ad spend",
      "Local SEO and Google Business Profile",
      "Monthly strategy call and report",
    ],
  },
  {
    name: "Scale",
    audience: "For established brands running several channels.",
    price: 18000,
    plus: true,
    features: [
      "4+ platforms, content built to plan",
      "2 shoot days a month",
      "Full-funnel paid media, any ad spend",
      "Ongoing SEO with content",
      "Email and SMS campaigns",
      "A quarterly campaign concept from OX Creative",
      "Dedicated account manager",
    ],
  },
];

export const addOnsNote =
  "Arabic content, extra platforms, extra shoot days and influencer campaigns are available as add-ons on every plan.";

export const planCta = { label: "Get a free quote", href: "#contact" } as const;

/** "AED 4,500" — fixed locale so server and client render the same string. */
export const formatAed = (n: number) => `AED ${n.toLocaleString("en-US")}`;

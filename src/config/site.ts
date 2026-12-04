/**
 * Site-wide configuration: business details, navigation and feature flags.
 * Everything here comes from the prototype. Anything not yet confirmed is `null`
 * and must not be guessed — fill it in when the business provides it.
 */

export type NavItem = { label: string; href: string };
export type SocialLink = { label: string; href: string | null };

const phoneE164 = "+971524512525";

export const siteConfig = {
  name: "OX Media",
  title: "OX Media — Dubai",
  tagline: "We make brands impossible to ignore.",
  description:
    "OX Media is a UAE-based full-service marketing agency bringing strategy, design, content and performance marketing together so a brand’s presence turns into revenue.",
  locale: "en_AE",

  /** Production origin, e.g. "https://example.com". Set NEXT_PUBLIC_SITE_URL once the domain is confirmed. */
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || null,

  contact: {
    phoneDisplay: "+971 52 451 2525",
    phoneHref: `tel:${phoneE164}`,
    /** Digits only, international format, as required by WhatsApp Click-to-Chat. */
    whatsappNumber: phoneE164.replace(/\D/g, ""),
    addressShort: "Hamarain Center, Al Muraqqabat, Deira",
    addressFull: "Hamarain Center, Al Muraqqabat, Deira, Dubai",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Hamarain+Center+Al+Muraqqabat+Deira+Dubai",
    timeZone: "Asia/Dubai",
    country: "Dubai, United Arab Emirates",
  },

  nav: [
    { label: "Home", href: "/#top" },
    { label: "Agencies", href: "/#agencies" },
    { label: "About us", href: "/#about" },
    { label: "Pricing", href: "/pricing" },
    { label: "FAQ", href: "/#faq" },
    { label: "Contact", href: "/#contact" },
  ] satisfies NavItem[],

  /** Nav call to action (desktop button; inside the menu on phones and tablets). */
  navCta: { label: "Let’s talk", href: "/#contact" } satisfies NavItem,

  /** Mobile menu button labels (screen readers). */
  menu: { open: "Open menu", close: "Close menu", label: "Site menu" },

  /**
   * Placeholders in the prototype — real profile URLs still to be supplied.
   * While href is null the footer shows the name without a link (no broken "#" links).
   */
  socials: [
    { label: "Instagram", href: null },
    { label: "LinkedIn", href: null },
    { label: "Facebook", href: null },
  ] as SocialLink[],

  footer: {
    explore: [
      { label: "Agencies", href: "/#agencies" },
      { label: "About us", href: "/#about" },
      { label: "Pricing", href: "/pricing" },
      { label: "FAQ", href: "/#faq" },
      { label: "Contact", href: "/#contact" },
    ] satisfies NavItem[],
    rights: "All rights reserved.",
    copyrightYear: process.env.NEXT_PUBLIC_BUILD_YEAR ?? "",
  },

  features: {
    /** Hidden in the prototype until real projects are ready. */
    work: false,
    /** Hidden in the prototype until exact client wording is approved. */
    testimonials: false,
    /** Client logos are placeholders: shown in development only, never in production. */
    clients: process.env.NODE_ENV !== "production",
  },
} as const;

export type SiteConfig = typeof siteConfig;

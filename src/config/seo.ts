import type { Metadata } from "next";
import { siteConfig } from "./site";

/**
 * Default metadata for every page. Pages override `title`/`description` as needed;
 * the title template appends " — OX Media". Absolute OG URLs switch on automatically once
 * NEXT_PUBLIC_SITE_URL is set. Canonical URLs are per page (see `canonical()`), never here —
 * a layout-level canonical would make every page point at the homepage.
 */
export function defaultMetadata(): Metadata {
  const { url, name, title, description, locale } = siteConfig;

  return {
    ...(url ? { metadataBase: new URL(url) } : null),
    title: { default: title, template: `%s — ${name}` },
    description,
    applicationName: name,
    openGraph: {
      type: "website",
      siteName: name,
      title,
      description,
      locale,
      ...(url ? { url } : null),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    formatDetection: { telephone: false },
  };
}

/** A page's canonical URL (relative to metadataBase). Omitted until the domain is confirmed. */
export function canonical(path: string): Metadata {
  return siteConfig.url ? { alternates: { canonical: path } } : {};
}

/**
 * schema.org description of the business for search engines — confirmed details only
 * (name, description, phone, address from the prototype). URL and logo are added once the
 * domain is set. Deliberately no opening hours, geo-coordinates or social profiles: not supplied.
 */
export function organizationJsonLd(): Record<string, unknown> {
  const { url, name, description, contact } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name,
    description,
    telephone: contact.phoneDisplay.replace(/\s+/g, " "),
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.addressShort,
      addressLocality: "Dubai",
      addressCountry: "AE",
    },
    ...(url ? { url, logo: `${url}/icon.svg`, image: `${url}/opengraph-image` } : null),
  };
}

/** Serialise JSON-LD safely for a <script> tag (escapes "<", per the Next.js JSON-LD guide). */
export const jsonLdHtml = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

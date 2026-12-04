export type Agency = {
  /** URL-safe key, used for #agency-{slug} anchors and future /agencies/{slug} pages */
  slug: string;
  name: string;
  tagline: string;
  services: string;
  body: string;
};

export type Faq = { question: string; answer: string };

export type WhyPoint = { title: string; body: string };

export type WorkItem = {
  title: string;
  category: string;
  href: string;
  /** Project cover image (public path). Real imagery only — no placeholders in production. */
  image: { src: string; alt: string };
};

export type Testimonial = { quote: string; attribution: string };

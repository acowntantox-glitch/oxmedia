import type { Testimonial, WorkItem } from "../types";

/**
 * Work and testimonials are hidden in the prototype until real content exists.
 * Keep these empty until approved projects / exact client quotes are supplied;
 * then switch on `siteConfig.features.work` / `.testimonials`.
 */

export const workIntro = {
  title: "Selected work",
  cta: { label: "Start a project", href: "/#contact" },
} as const;

export const workItems: readonly WorkItem[] = [];

export const testimonialsIntro = { title: "In their words" } as const;

export const testimonials: readonly Testimonial[] = [];

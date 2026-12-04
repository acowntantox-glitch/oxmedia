import type { Metadata } from "next";
import { RevealObserver } from "@/components/motion/RevealObserver";
import { canonical } from "@/config/seo";
import { ContactSection } from "@/features/contact/components/ContactSection";
import { PricingSection } from "@/features/pricing/components/PricingSection";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "OX Media plans and prices in AED: Launch from AED 4,500, Growth from AED 9,500 and Scale from AED 18,000 a month.",
  ...canonical("/pricing"),
};

/** Pricing: monthly plans, then the contact hub (plan buttons link to it). */
export default function PricingPage() {
  return (
    <main id="top">
      <PricingSection />
      <ContactSection />
      {/* Last, so it starts only once this page's content has hydrated (see RevealObserver). */}
      <RevealObserver />
    </main>
  );
}

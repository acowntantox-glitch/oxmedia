import type { Metadata } from "next";
import { RevealObserver } from "@/components/motion/RevealObserver";
import { canonical, jsonLdHtml, organizationJsonLd } from "@/config/seo";
import { siteConfig } from "@/config/site";
import { ContactSection } from "@/features/contact/components/ContactSection";
import { AboutSection } from "@/features/home/sections/About/AboutSection";
import { AgenciesSection } from "@/features/home/sections/Agencies/AgenciesSection";
import { ClientsSection } from "@/features/home/sections/Clients/ClientsSection";
import { FaqSection } from "@/features/home/sections/Faq/FaqSection";
import { HeroSection } from "@/features/home/sections/Hero/HeroSection";
import { ServiceMarqueeSection } from "@/features/home/sections/ServiceMarquee/ServiceMarqueeSection";
import { TestimonialsSection } from "@/features/home/sections/Testimonials/TestimonialsSection";
import { WhySection } from "@/features/home/sections/Why/WhySection";
import { WorkSection } from "@/features/home/sections/Work/WorkSection";

export const metadata: Metadata = canonical("/");

/** Homepage — section order exactly as in the prototype. */
export default function HomePage() {
  const { features } = siteConfig;

  return (
    <main id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(organizationJsonLd()) }} />
      <HeroSection />
      <ServiceMarqueeSection />
      <AboutSection />
      <AgenciesSection />
      {features.work && <WorkSection />}
      <WhySection />
      {features.testimonials && <TestimonialsSection />}
      {features.clients && <ClientsSection />}
      <FaqSection />
      <ContactSection />
      {/* Last, so it starts only once this page's content has hydrated (see RevealObserver). */}
      <RevealObserver />
    </main>
  );
}

import type { Faq } from "../types";

export const faqIntro = {
  title: "Questions, answered.",
  body: "Still curious? Send us a note and we’ll reply within one working day.",
  cta: { label: "Ask your own question", href: "/#contact" },
} as const;

export const faqs: readonly Faq[] = [
  {
    question: "How do you grow brands in the UAE?",
    answer:
      "We start with research into your business and audience, then build one strategy across content, social, paid ads and positioning.",
  },
  {
    question: "How much do your services cost?",
    answer:
      "Pricing is custom to your goals and scope, with packages for startups, SMEs and established companies. Quotes are free.",
  },
  {
    question: "How soon will we see results?",
    answer: "Paid campaigns can show results within the first week. Organic social typically gains traction in 60–90 days.",
  },
  {
    question: "Do you work outside Dubai?",
    answer: "Yes. We work with clients across the UAE and with international brands entering the market.",
  },
  {
    question: "What makes OX Media different?",
    answer:
      "One integrated team of strategists, creatives and performance marketers, with strategies built for the local market.",
  },
];

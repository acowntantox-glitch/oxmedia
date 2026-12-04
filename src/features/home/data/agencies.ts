import type { Agency } from "../types";

export const agenciesIntro = {
  label: { start: "Our agencies", end: "One discipline or several" },
  title: ["Six specialists.", "One OX."],
  body: "Creative, social, communications, production, events and technology teams. Each can run a brief on its own, and they join up when the work needs more.",
} as const;

export const agencies: readonly Agency[] = [
  {
    slug: "creative",
    name: "Creative",
    tagline: "Ideas with somewhere to go.",
    services: "Brand strategy, identity, campaign concepts and creative direction.",
    body: "We begin with your audience and the problem worth solving, then build ideas strong enough to travel across channels, formats and markets — from a brand’s foundations to its next big campaign.",
  },
  {
    slug: "social",
    name: "Social",
    tagline: "Show up where your audience already is.",
    services: "Social strategy, content creation, community management and paid social.",
    body: "We give brands a voice people want to follow. That means content worth stopping for, a community that is looked after, and the judgement to know when to lead the conversation and when to listen.",
  },
  {
    slug: "communications",
    name: "Communications",
    tagline: "Say it clearly. Be heard.",
    services: "Public relations, media relations, reputation management and influencer partnerships.",
    body: "We help organisations earn attention and keep trust, with clear stories, real relationships with media and creators, and communications that understand the moment they land in.",
  },
  {
    slug: "production",
    name: "Production",
    tagline: "From brief to final frame.",
    services: "Video, photography, motion graphics and post-production.",
    body: "From the first treatment to the final grade, our crews, studio and editors make work for every screen and space — campaign films, product shoots, food photography and motion that moves.",
  },
  {
    slug: "events",
    name: "Events",
    tagline: "Moments people remember.",
    services: "Brand activations, launches, exhibitions and corporate events.",
    body: "We plan and run the moments where people meet a brand in person, handling concept, production, staging and guests so the day feels effortless and gets talked about long after.",
  },
  {
    slug: "technology",
    name: "Technology",
    tagline: "Build the tools that grow you.",
    services: "Websites, apps, SEO, automation and digital platforms.",
    body: "We design and build fast, useful digital products for the people who use them, and the search, email and automation behind them that turn visits into business.",
  },
];

export const agencyAnchor = (slug: string) => `agency-${slug}`;

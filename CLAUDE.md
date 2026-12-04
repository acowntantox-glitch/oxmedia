@AGENTS.md

# OX Media website

Official site for OX Media, a Dubai creative/digital agency. Next.js 16 (App Router, Cache Components),
React 19, TypeScript strict, Tailwind v4, Resend + Zod for the contact form. No database.

## Source of truth

`prototype of ox/index.html` is the visual reference. Match it exactly — do not redesign, approximate
values, or swap in generic patterns. When in doubt, read the prototype's CSS/JS and port the real values.

**Light theme only.** The prototype has a dark mode; it is intentionally dropped. No theme toggle,
no `data-theme`, no dark values. When porting prototype CSS, replace `light-dark(a, b)` with `a`.

## Commands

- `npm run dev` — dev server (http://localhost:3000)
- `npm run check` — typecheck (`next typegen && tsc`), lint, production build. Must pass before a stage is done.

## Structure

- `src/app/` — routes, root layout (fonts, BootScript, nav, footer, splash), SEO files, `api/contact`.
- `src/styles/` — `tokens.css` (all design tokens), `base.css` (prototype reset), `components.css`
  (shared classes: `.wrap .band .blue .mute .head .note .sec-label .btn* .arr .ln .rv .logo .word`).
- `src/components/` — `brand/` (OX sprite, tiles, logo), `navigation/`, `layout/`, `ui/`, `motion/`.
- `src/features/home/` — `sections/<Name>/` (server component + `*.client.tsx` parts + CSS Module), `data/`, `types.ts`.
- `src/features/contact/` — form/actions UI, `validation/schema.ts` (shared client+server), `services/email.ts`
  (Resend, server-only), `services/whatsapp.ts` (Click-to-Chat URL builder).
- `src/config/` — `site.ts` (business details, nav, feature flags), `seo.ts`, `env.server.ts`.

## Conventions

- Server Components by default; `"use client"` only for real interactivity. Keep client parts small.
- Styling: section CSS goes in a CSS Module ported verbatim from the prototype; reach shared classes with
  `:global(...)`. Tailwind is loaded **without Preflight** and only with OX tokens (`bg-blue`, `text-mute`,
  `font-display`, `ease-brand`); it does not run on `*.module.css`.
- Keyframes used by a module must be defined in that module (names are scoped).
- Write only the standard (unprefixed) property in CSS Modules — Lightning CSS adds vendor prefixes.
  Writing both `-webkit-backdrop-filter` and `backdrop-filter` made it drop the standard one (no blur in Chrome).
  After porting, compare computed styles with the prototype; a silently dropped declaration looks "almost right".
- Scroll effects: use `useFrame` (one shared rAF loop). The callback only READS layout and returns a function
  that WRITES styles imperatively (all reads run before any writes each frame); no per-frame React state.
  Keep the math in a pure function (see `Hero/heroScroll.ts`).
  Reveal-on-scroll = add class `rv` (+ `style={{"--i": n}}` for stagger); `RevealObserver` handles it.
  Every page must render `<RevealObserver />` as the LAST child of its content (not in the root layout):
  it must start after that content hydrates, or a reload part-way down the page causes hydration
  mismatches and hidden content. Revealed state is the `data-revealed` attribute, never a class.
  The reveal rules live in `styles/reveal.css`, deliberately unlayered so they beat a section's own
  opacity/transform by specificity, as in the prototype. An inline style still beats them.
- Contact email: see `docs/contact-email-setup.md`. Never fake a successful send.
- Infinite CSS animations must pause off-screen: `usePauseWhenOffscreen(ref)` + `[data-offscreen] … {animation-play-state: paused}`.
- SEO: canonical URLs are per page (`canonical("/path")` in the page's metadata), never in the root layout.
- Elements positioned by scroll JS need their resting position in CSS too, or they jump on hydration (CLS).
- Respect reduced motion (`useReducedMotion`, CSS media query). Hover-only effects: gate on `useFinePointer`.
- Content lives in `features/*/data` — never hardcode copy in components. Never invent clients,
  testimonials, projects, stats or business details; unknown values stay `null` in config.
- Placeholder client logos are development-only (`siteConfig.features.clients`). Work/testimonials are off.
- Secrets only via env (`.env.example`); never import `env.server.ts` or `services/email.ts` from client code.

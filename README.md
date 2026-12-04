# OX Media website

Official website for OX Media, a creative and digital agency in Dubai.

Built with Next.js 16 (App Router), React 19, TypeScript (strict) and Tailwind CSS v4. The contact form
uses Resend and Zod. There is no database.

## Getting started

Requirements: Node.js 20 or newer (developed on Node 24) and npm.

```bash
npm install
cp .env.example .env.local   # then fill in the values (see "Environment variables")
npm run dev                  # http://localhost:3000
```

The site runs without any environment variables. Only the contact form needs them: until they are set,
it shows an error instead of sending.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generate route types, then `tsc --noEmit` |
| `npm run check` | Typecheck, lint and production build. Must pass before changes are merged |

## Environment variables

Copy `.env.example` to `.env.local` for local work, and set the same variables in your hosting
provider for production. **Never commit real values.** `.env*` files are git-ignored, except
`.env.example`.

| Variable | Used for |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Production origin: canonical URLs, sitemap, share images |
| `RESEND_API_KEY` | Sending contact-form email (server only) |
| `CONTACT_TO_EMAIL` | Inbox that receives enquiries (server only) |
| `CONTACT_FROM_EMAIL` | Sender on a domain verified in Resend (server only) |

The full setup and testing guide is [docs/contact-email-setup.md](docs/contact-email-setup.md).

## Page sections

The homepage has these sections, in order: Hero, Service marquee, About, Agencies, Why OX, Clients,
FAQ, Contact and Footer.

- **Clients** shows placeholder logos in development only. It is hidden in production until real
  logos are approved.
- **Work** and **Testimonials** exist in the code but are switched off in `src/config/site.ts`.
- **Contact** sends enquiries by email through Resend. The WhatsApp button opens Click-to-Chat with a
  pre-filled message; the visitor still presses Send in WhatsApp.

## Project structure

```
src/
  app/          routes, root layout, SEO files (sitemap, robots, OG image), api/contact
  styles/       tokens.css (design tokens), base.css, components.css, reveal.css
  components/   brand, navigation, layout, ui, motion (shared hooks such as useFrame)
  features/
    home/       sections/<Name>/ (server component + client parts + CSS Module), data/, types.ts
    contact/    form UI, validation/schema.ts, services/email.ts, services/whatsapp.ts
  config/       site.ts (business details, nav, feature flags), seo.ts, env.server.ts
docs/           setup guides
prototype of ox/  the approved HTML prototype (visual source of truth)
```

## Design rules

- `prototype of ox/index.html` is the visual reference. Match it exactly: no redesigns or approximate
  values.
- Light theme only.
- Website copy lives in `src/features/*/data`. Business details live in `src/config/site.ts`. Values
  that aren't known yet stay `null`; never invent clients, stats or contact details.
- Respect reduced-motion preferences. Infinite animations pause when off-screen.

[CLAUDE.md](CLAUDE.md) holds the full contributor conventions.

## Deployment

Any host that runs Next.js 16 works, for example Vercel or a Node server running `npm run build`
followed by `npm start`. Before going live:

1. Set the four environment variables.
2. Verify the sending domain in Resend, then send a real test enquiry from the live site.
3. Add the social media URLs in `src/config/site.ts`. Until a URL is set, the footer shows that network's name as plain text, not a link.
4. Test on real Safari and iOS devices.

## License

Proprietary. © OX Media. All rights reserved.

## Github updates 

git add .
git commit -m "Describe your changes"
git push
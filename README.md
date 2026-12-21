# stratosfi-landing

The landing page for [Stratosfi](https://stratosfi.xyz): custom websites for local businesses, designed, built and hosted by Rafe.

Next.js 16 (App Router, Cache Components) with TypeScript, CSS Modules on design tokens, and GSAP + ScrollTrigger + Lenis for motion. The whole site is prerendered as static content.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build && npm start
npm run preview # the production build in the Cloudflare Workers runtime
```

## Where things live

| What | Where |
|---|---|
| Copy, prices, hosting plans, FAQs, case studies | `src/data/*.ts`: edit these, not the components |
| Brand tokens (colours, fonts, radius, three modes) | `src/styles/brand.css`: the only file that changes for a rebrand |
| Shared scales (spacing, type, motion) | `src/styles/base.css` |
| Sections of the page | `src/components/sections/` |
| Logo, buttons, links, section shell | `src/components/ui/` |
| Header with the altimeter, footer | `src/components/layout/` |
| All scroll and intro motion | `src/components/motion/Motion.tsx` (wired by `data-*` attributes) |
| SEO and AI search | `src/app/layout.tsx` (metadata), `src/lib/jsonld.ts`, `src/app/{robots,sitemap,manifest}.ts`, `src/app/llms.txt/route.ts`, `src/app/opengraph-image.png` (social card, 1200x630) |
| Design rules | `DESIGN.md`, brand brief in `docs/brand/IDENTITY.md` |

## SEO and AI search

- Metadata with canonical URL, Open Graph and Twitter cards, and a generated 1200×630 social image in the brand's look.
- JSON-LD graph: `WebSite`, `ProfessionalService` (with every price as an `Offer`), `Person` and `FAQPage`, all built from `src/data` so it can never disagree with the page.
- `robots.txt` explicitly allows search engines and AI assistants (GPTBot, ClaudeBot, PerplexityBot and others), plus `sitemap.xml`.
- `/llms.txt`: a plain-text summary of services, prices, terms, work and FAQs for AI assistants, generated from the same data.
- Semantic HTML: one `h1`, ordered headings, `dl` for facts, native `details` for the FAQ, descriptive alt text.

## Hosting (Cloudflare Workers)

The site runs on Cloudflare Workers through the [OpenNext adapter](https://opennext.js.org/cloudflare). Every page is prerendered, so the Worker mostly serves static files from Cloudflare's edge.

- `wrangler.jsonc`: the Worker (`stratosfi-landing`), its bindings, and the custom domains `stratosfi.xyz` and `www.stratosfi.xyz`.
- `open-next.config.ts`: the adapter config (prerendered pages are read from static assets).
- Deploys run from Cloudflare Workers Builds, connected to this repo: a push to `main` builds with `npx opennextjs-cloudflare build` and deploys with `npx opennextjs-cloudflare deploy`. Other branches get preview URLs.
- To deploy from a laptop instead: `npx wrangler login`, then `npm run deploy`.

The custom domains are created on the first deploy. Cloudflare refuses if `stratosfi.xyz` or `www` already has an A, AAAA or CNAME record, so delete those first. Leave the iCloud mail records (MX, TXT, CNAME under `sig1._domainkey`) alone.

## Contact form

The form validates, then opens the visitor's email app with the enquiry written out to rafe@stratosfi.xyz. It needs no server or form service. To store enquiries instead, add a route handler and an email provider (for example Resend) and post to it from `ContactForm.tsx`.

## Updating numbers

Visitor counts (`src/data/work.ts`) come from Cloudflare analytics, and uptime (`src/data/site.ts`) is the 99.9% target. Replace them with monitored figures as they come in, and bump `updated` in `src/data/site.ts`.

# DESIGN.md: Stratosfi

Single source of truth for every Stratosfi page and screen. Follow it exactly, and update it first when a decision changes. Brand brief: `docs/brand/IDENTITY.md`.

## Brief
- Subject: Stratosfi, Rafe's studio. Custom websites for local businesses, designed, built and hosted by one senior engineer.
- Job of the page: get a qualified enquiry.
- Look: a climb from blue sky to the edge of space. Flat ultramarine fields, wide Anybody display type, Geist body, Geist Mono readouts, and one Airglow (mint) accent.

## Tokens
- `src/styles/brand.css`: primitives (`--sky-*`, `--glow-*`) and semantic roles in three modes. Components never use primitives.
  - cloud (light): `:root, [data-mode="cloud"]`
  - sky (dark): `[data-mode="sky"]`, plus `data-alt="0..4"` for the ground, from Stratos blue to Stratopause
  - glow (accent flooded once, for contact): `[data-mode="glow"]`
- `src/styles/base.css`: spacing, type scale, motion, focus ring, density.
- Shared shape and depth: `--radius` (4px, everything), `--radius-device` (phone previews only), `--shadow-lift` (the only shadow, used on preview frames).
- Roles: background, foreground, card, primary, primary-hover, muted-foreground, accent, destructive, success, border, border-strong, input, ring, fill-hover, plus shadcn-compatible extras.

## Components
- ui: `Logo`/`LogoMark`, `Button`/`ButtonLink` (primary, outline, sm, busy, disabled), `TextLink`, `Section` (sets mode, altitude and layer), `SectionHead`, `LayerLabel`.
- layout: `Header` (always visible, altimeter 0 to 50 km, takes the mode of the section under it, solid once scrolled), `Footer`.
- sections: `Hero`, `Work` (case studies + proof; each case shows the live site's desktop view in a browser frame, with its phone view in a device frame overlapping the outer corner), `Pricing` (whole-row hover fill), `Hosting`, `Process`, `Faq`, `About`, `Contact` + `ContactForm`.

## Motion (`src/components/motion/Motion.tsx`)
- Lift-off intro: headline lines rise out of masks, the earth's limb draws, the header settles.
- On scroll: the earth falls away, the body ground tweens layer by layer, headings lift in, browser frames unmask and the phone previews float upward past them, the process line draws, the About statement brightens word by word.
- `gsap.matchMedia` disables all of it under reduced motion. Content is server-rendered and visible without JavaScript.

## Rules
- Semantic tokens only in components: no hex and no primitives. The OG image and icons are the exception, because they render outside the page's CSS.
- Every section is a `Section` with a mode (and altitude for sky).
- Copy and facts live in `src/data`. Never invent claims or numbers.
- Check contrast after colour changes. Every current pair passes WCAG AA.
- Work screenshots are real captures of the live sites: desktop at 1440x900 and phone at 390x844, both at 2x, saved as WebP in `public/images/work/`. Retake them when a client site changes.
- Check 1440 px and 390 px widths, hover and focus states, and reduced motion before merging.

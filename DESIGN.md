# DESIGN.md

Design system for inodepi.dev: the main portfolio site, its case-study pages, the `/websites/`
page with five fictional demo builds under `/demo/`.

## Product truth

inodepi is the one-person practice of **Christian John Vallejos**: AI receptionist and
follow-up systems for local service businesses, on whatever website and tools they already
use. A solo practitioner's portfolio.

The homepage runs Hero → Selected work (`#work`) → Speed-to-Lead proof recording → Process →
About (`#about`) → Contact (`#contact`). There is no pricing, FAQ, lead form, extras page or
agent-skill section: the portfolio shows selected work, explains how the builds are made, and
points to email, the Zoho Calendar booking widget and a Google Form for fit questions. Founder: Christian John Vallejos.
Say: "I · node · Pi".

The homepage features the case-study cards (the live AI receptionist, the roofing website demo
and the four supporting systems: AI Lead Enrichment, Lead Intake, Dead Lead Retrieval, AR
Invoice Reminder). `/websites/` lists the five concept website builds. `/demo/ridgeworks/` is
the live flagship demo with the AI demo line, recording, and summary + quote email. The
omnichannel receptionist page, extras pages, side projects and games are removed.

Modes: main portfolio pages and `/websites/` are **Persuade**; demo pages are **Persuade**
surfaces selling the visitor's own business back to them, with the systems layer as proof.

## Main site

- Dark drafting-board surface, amber accent, node-graph vocabulary (chips, ports, `node/` ids).
  A light "paper" palette follows `prefers-color-scheme`; both live in `src/styles/global.css`.
  The header carries an Auto / Light / Dark theme button; the choice is saved in `localStorage`.
- Type: Bricolage Grotesque (display), Inter (body), system mono for identifiers and data.
- Components: `.btn`, `.tag`, `.container`, `.section`; cards use hairline borders and a
  coloured node chip, never decorative gradients or glows.
- Motion: one orchestrated hero entrance; reduced motion swaps the hero video for its poster.
- Every page in the series closes on the same question: "The website's all good. But the rest of
  the week?" with one action to `/#work`. `LeadsBand` renders it in the main-site skin;
  `LoopTeaser` renders it inside each demo, themed by that brand.

## Demo builds

Each demo is a separate visual world with its own tokens set per page:

| Route | World | Ground | Accent | Display face |
| --- | --- | --- | --- | --- |
| `/demo/ridgeworks/` | Storm-season roofing, hi-vis field notes | deep green-black `#0d1a1c` | safety yellow `#ffd23f` | Barlow Condensed |
| `/demo/furnaceworks/` | Work-order paperwork, dispatch board | cool paper `#eef1f4`, ink panels `#101a24` | furnace orange `#e4551f` (dark ink on it) | Archivo |
| `/demo/redline-towing/` | Night highway, hi-vis signage | asphalt `#14181a` | safety yellow `#ffd400` | Barlow Condensed |
| `/demo/fernhollow/` | Off-grid forest, hospitality | forest `#1b3527` + sage `#e9ecdf` | lantern `#e2a33c` | Gabarito |
| `/demo/lumen-dental/` | Warm clinical, text-first | bone `#f8f7f4` | plum `#a63d6b` | Schibsted Grotesk |

Shared rules:

- `src/layouts/DemoLayout.astro` sets base resets, the demo ribbon, the coupon footer, and
  `[hidden]` handling. Every demo is `noindex` and excluded from the sitemap.
- `LoopTeaser` closes every demo: an inverted band asking "The website's all good. But what
  about the leads?" with one button, "See what makes you get leads", that leaves the demo for
  `/#work`. Demos otherwise never explain the machinery.
- `DemoForm` is client-side on four demos; the Ridgeworks estimate form posts to the live
  inodepi n8n workflow (validated, rate-limited, honeypot). Each form has a honeypot field.
  Demos otherwise never explain the machinery.
- Copy is authored per brand; prices, names, and queues are sample content and are labelled
  as such. No invented customer claims or review counts.
- One authored entrance per page; no scroll-triggered effects, no hover lifts on cards.

## Brand marks

- One authored SVG mark per demo, in `src/components/demo/DemoMark.astro`: flame
  (FurnaceWorks), tow hook (Redline), fir (Fernhollow), tooth with a light seam (Lumen).
- Marks take `size` in rem and inherit `currentColor`; the page sets the colour (chip ink,
  hi-vis yellow, chalk white, plum). No gradients, no bevels, no third-party shapes.
- The main site keeps its own node-graph wordmark; demo marks never appear on it.

## Accessibility and performance floor

- 44px minimum touch targets; visible `:focus-visible` rings on every interactive element.
- WCAG AA contrast verified on tokens and on inverted panels (tool chips are tinted from
  the panel's own text colour, never pure accent on a light panel).
- No horizontal overflow at 320px; form states (empty, filled, success, reset) all tested.
- Static Astro output, no client framework; forms use one inline script per page.

## Photography

- Demo photos are CC0 / public-domain images sourced through Openverse (Stocksnap,
  Rawpixel), stored per demo under `public/demo/<slug>/`, and credited in
  `public/demo/CREDITS.md`.
- Each photo is cropped to its display slot and graded to the brand: Redline dusk-cool,
  Lumen warmed, FurnaceWorks cooled, Fernhollow left natural. All ship as WebP.
- No third-party logos, readable phone numbers, or client work appear in frame; photos
  support the demo story rather than standing in for proof.

## Known deliberate choices

- The main site keeps a 52px grid background and noise overlay as the drafting-paper motif;
  the detector flags it as advisory.
- The demo ribbon is intentionally visible at the top of every demo page, and its preview
  screenshot includes it.

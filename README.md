# inodepi

Portfolio site for Christian John Vallejos — AI receptionist and follow-up systems for local
service businesses. Built with Astro, Tailwind CSS, and GitHub Pages (static output).

Live site: https://inodepi.dev

![inodepi homepage preview](./public/og.png)

## Local development

```bash
npm install
npm run dev
```

Build and preview the production output:

```bash
npm run build
npm run preview
```

Run the tests:

```bash
npm test
```

## Deploy

1. **Pages URL** — `site` is set to `https://inodepi.dev` and the site is served
   from the domain root (no `base` path).
2. **Pages source** — repository Settings → Pages → Source: **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and deploys on every push to `main`.
4. Verify a deploy with `gh run list --limit 1` / `gh run watch <id>`.

## Site map

- **Homepage** — hero, selected work (case-study cards), Speed-to-Lead proof recording, process,
  about, contact.
- **Case studies** — `/lead-intake/`, `/lead-enrichment/`, `/dead-lead-retrieval/`,
  `/ar-invoice-reminder/`, `/voice-receptionist/`.
- **Services** — `/ai-receptionist/`, `/missed-call-textback/`, `/quote-follow-up/`; linked
  from the homepage services strip.
- **Guides** — `/guides/missed-calls-cost/`, `/guides/quote-follow-up-sequence/`.
- **Websites** — `/websites/` lists the five concept website builds; each demo lives under
  `/demo/<slug>/` and is `noindex`.
- **Fit questions** — `/fit-questions/` embeds a Google Form for project qualification.
- **Privacy** — `/privacy/` covers the demo form, live AI call and Zoho Calendar booking.
- **404** — custom not-found page.

The old `/extras/` page (agent skills, side projects, games), pricing, FAQ, floating intake
form and retired omnichannel receptionist page were removed in the portfolio cleanup. Old
links to them return 404; fit questions now live as a Google Form on `/fit-questions/`.

## Booking and contact

The contact section renders the availability calendar and booking flow in the site's own
dark/light theme, backed by Zoho Calendar's public appointment-booking API. Three values in
`src/data/projects.ts` drive it:

- `siteConfig.bookingUrl` — public Zoho booking link (`https://zcal.info/...`) used for buttons
  and the fallback link.
- `siteConfig.bookingId` — the public booking-page token from the Zoho booking link.
- `siteConfig.bookingProxyUrl` — n8n webhook (`inodepi-zoho-booking`) that proxies `details`,
  `slots`, `otp` and `book` calls to `calendar.zoho.com/zcal/public/slotBooking` with CORS
  headers (Zoho's API does not send `Access-Control-Allow-Origin`). Workflow: **inodepi — Zoho
  Booking Proxy** in the Railway n8n instance.

The booking page itself stays in Zoho Calendar; details such as duration, availability, title
and OTP email are edited there. Cal.com is no longer used anywhere on the site.

## Live n8n workflows

| Workflow | ID | Role |
|---|---|---|
| Ridgeworks — Estimate Intake (demo) | `1duYOVfCxQfHHFhU` | Demo estimate form → sheet + Telegram (validated, rate-limited) |
| Ridgeworks — Web Call Token | `MWI68ih3yn8ylSgr` | Mints a Retell browser call token behind an IP/global rate limit |
| Ridgeworks — Call Summary Email | `xAK9laS3V1Z0l1Xq` | Retell `call_analyzed` → summary + ballpark quote email + owner Telegram |

The Ridgeworks demo is the only live form on the site. It posts to the Estimate Intake workflow
(validated, rate-limited, honeypot field).

## Editing content

### `src/data/projects.ts`

- `siteConfig` — name, role, email, Zoho booking links, GitHub URL, response time.
- `automationRepos` — the case-study cards. `featured: true` puts a card on the homepage Work
  section; `repoUrl` is the case-study path.

### `src/styles/global.css`

The `:root` block holds the dark palette; the `@media (prefers-color-scheme: light)`
block holds the light palette. The site follows the visitor's browser setting. The header
carries an Auto / Light / Dark theme button; the choice is saved in `localStorage`.

## SEO

- `@astrojs/sitemap` generates `/sitemap-index.xml` and `/sitemap-0.xml` at build time.
- `public/robots.txt` points crawlers at the sitemap.
- Every page has a canonical URL, OG/Twitter meta, a 1200×630 social card (`public/og.png`)
  and JSON-LD (`ProfessionalService` on home, `CreativeWork` + breadcrumbs on the case studies).
- After deploying, submit `https://inodepi.dev/sitemap-index.xml` in Google Search
  Console (URL-prefix property; verify with the HTML file or meta tag Google provides).

## Brand

- **Mark:** a π drawn as a node graph — two legs ending in nodes, one filled, one outlined.
- **Wordmark:** `inode` + the π glyph, read as “I · node · Pi”. The favicon and mark
  live in `public/favicon.svg` and `public/logo.svg`.

## Structure

```
src/
  components/   Hero, FeaturedRepos, SpeedToLead, Process, About, Contact, Footer,
                BrandMark, PiGlyph, DemoBuilds, LeadsBand, VideoBeats,
                AutomationBreakdown, ProjectShell; demo/ DemoForm, DemoMark, LoopTeaser
  data/         projects.ts (typed content)
  layouts/      Base.astro, DemoLayout.astro
  pages/        index, websites, case-study pages, demo pages, privacy, 404
  styles/       global.css (design tokens)
public/         favicon.svg, videos/, images/, websites/, demo/
tests/          node:test build and site tests
```

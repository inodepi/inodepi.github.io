# inodepi

Portfolio and client-acquisition site for inodepi — automation systems & websites for home
services (and more). Built with Astro, Tailwind CSS, and GitHub Pages (static output).

Live site: https://inodepi.github.io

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

1. **Pages URL** — `site` is set to `https://inodepi.github.io` and the site is served
   from the domain root (no `base` path).
2. **Pages source** — repository Settings → Pages → Source: **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and deploys on every push to `main`.
4. Verify a deploy with `gh run list --limit 1` / `gh run watch <id>`.

## Proof pages

The homepage features two proof cards: the live **AI Voice Receptionist** and **Websites that
catch the lead** (the Ridgeworks demo). These supporting build pages are also published:

| Build | URL | What it does |
|---|---|---|
| **Lead Intake** | `/lead-intake/` | A five-field intake form (name, email, contact window, what to automate, consent). One submit writes a row to the `Intake` tab, posts a Telegram alert, and emails the lead a confirmation. Contact windows are generated in the visitor's timezone. Live on this site. |
| **AI Lead Enrichment** | `/lead-enrichment/` | Three n8n workflows enrich each lead from its own site, send up to 25 researched emails a day at 09:30 in the prospect's timezone, and follow up four times until someone replies. |
| **Dead Lead Retrieval** | `/dead-lead-retrieval/` | A daily run reopens dormant leads with context-aware check-ins it sends itself, flips the row to `Sent`, pings Discord (`#dead-leads`), and marks `Replied` when they answer. |
| **AR Invoice Reminder** | `/ar-invoice-reminder/` | A daily run computes days overdue, sends a tone-matched reminder (friendly / firm / urgent) from your inbox, logs the follow-up, and pings `#invoices`. A reply claiming payment flips the row to `Paid (claimed)` and stops the sequence. |
| **AI Voice Receptionist** | `/voice-receptionist/` | Retell answers calls, qualifies the lead and spells the email back; n8n emails the summary + ballpark quote and logs the lead. Live demo on the Ridgeworks page. |

The omnichannel receptionist page is retired: built but `noindex`, excluded from the sitemap.

The cold-outreach pipeline (CSV ingest → enrichment → sending → reply watcher) lives in
`../cold-outreach-pipeline/` and runs on the `LEADS` spreadsheet.

## Live n8n workflows

| Workflow | ID | Role |
|---|---|---|
| Intake Submit | `VKfmNsTcDJGKlCx7` | Intake form → sheet + Telegram + confirmation email (validated, rate-limited) |
| Fit Questions Handler | `3Yfm9NLYnEnUq6kQ` | Fit-questions form → sheet + confirmation email + Telegram (validated, rate-limited) |
| Ridgeworks — Estimate Intake (demo) | `1duYOVfCxQfHHFhU` | Demo estimate form → sheet + Telegram (validated, rate-limited) |
| Ridgeworks — Web Call Token | `MWI68ih3yn8ylSgr` | Mints a Retell browser call token behind an IP/global rate limit |
| Ridgeworks — Call Summary Email | `xAK9laS3V1Z0l1Xq` | Retell `call_analyzed` → summary + ballpark quote email + owner Telegram |

## Contact and intake

The site carries a floating intake form (bottom-right on every page) that posts to the
`Intake Submit` n8n workflow, a `/fit-questions/` form that posts to `Fit Questions Handler`,
and a Ridgeworks demo form that posts to `Ridgeworks — Estimate Intake`. All three are validated
and rate-limited in n8n and include a honeypot field. It also has a custom two-week calendar that
sends visitors to the Cal.com discovery event with `?date=YYYY-MM-DD`.
`siteConfig.calendarUrl` sets the destination.

## Editing content

Everything editable lives in two places.

### `src/data/projects.ts`

- `siteConfig` — name, email, Cal.com link, social URLs, response time.
- `automationRepos` — the featured repository cards. Toggle `featured` to choose what shows.
  `note` / `noteLink` add a small pricing or scope line under the summary.
- `sideProjects` — the side project cards. Set `size: 'large'` on one entry to make it the
  feature card above the grid; `demoUrl` makes the card link to a playable build.

### `src/components/IntakeFab.astro`

The floating intake form mounted on every page via `Base.astro`. It generates two contact
windows per day (10:30 PM and 2:30 AM, Asia/Manila) and renders them in the visitor's
timezone, then posts to `/webhook/intake-submit`.

### `src/styles/global.css`

The `:root` block holds the dark palette; the `@media (prefers-color-scheme: light)`
block holds the light palette. The site follows the visitor's browser setting. The header
carries an Auto / Light / Dark theme button; the choice is saved in `localStorage`.

## SEO

- `@astrojs/sitemap` generates `/sitemap-index.xml` and `/sitemap-0.xml` at build time.
- `public/robots.txt` points crawlers at the sitemap.
- Every page has a canonical URL, OG/Twitter meta, a 1200×630 social card (`public/og.png`)
  and JSON-LD (`ProfessionalService` on home, `CreativeWork` + breadcrumbs on the build pages).
- After deploying, submit `https://inodepi.github.io/sitemap-index.xml` in Google Search
  Console (URL-prefix property; verify with the HTML file or meta tag Google provides).

## Brand

- **Mark:** a π drawn as a node graph — two legs ending in nodes, one filled, one outlined.
- **Wordmark:** `inode` + the π glyph, read as “I · node · Pi”. The favicon and mark
  live in `public/favicon.svg` and `public/logo.svg`.

## Structure

```
src/
  components/   Hero, SpeedToLead, FeaturedRepos, Pricing, HomeFaq, Process,
                Contact, DemoSlideshow, IntakeFab, Footer, BrandMark, PiGlyph,
                LeadsBand, AgentSkills, SideProjects, DemoBuilds, VideoBeats,
                AutomationBreakdown, ProjectShell; demo/ DemoForm, DemoMark, LoopTeaser
  data/         projects.ts, skills.ts (typed content)
  layouts/      Base.astro, DemoLayout.astro
  lib/          changelog.ts (markdown renderer)
  pages/        index, extras, build pages, demo pages, privacy, fit-questions, 404
  styles/       global.css (design tokens)
public/         favicon.svg, videos/, images/, websites/, demo/
tests/          node:test build, link and changelog tests
```

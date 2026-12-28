/**
 * Single source of truth for the site's editable content.
 *
 * Case studies and featured cards are real builds. Toggle `featured` to control
 * what appears on the homepage; the layout adapts to the number of entries.
 */

export type NodeHue = 'teal' | 'violet' | 'rose' | 'amber' | 'blue';

export interface AutomationRepo {
  id: string;
  /** Repo / system name */
  title: string;
  /** One line naming the operational pain this system removes */
  problem: string;
  /** Tools and services the workflow touches */
  stack: string[];
  /** Two or three sentences on what the system does and how it is wired */
  summary: string;
  /** Link to the case study page */
  repoUrl: string;
  /** Override the card's link label */
  linkLabel?: string;
  /** Set to false to hide from the homepage work section */
  featured: boolean;
  /** Chip colour used on the card's node header */
  hue: NodeHue;
}

export interface SiteConfig {
  name: string;
  role: string;
  founderName: string;
  email: string;
  bookingUrl: string;
  bookingId: string;
  bookingProxyUrl: string;
  githubUrl: string;
  responseTime: string;
}

export const siteConfig: SiteConfig = {
  name: 'inodepi',
  role: 'AI receptionist, websites & follow-up for home-service businesses',
  founderName: 'Christian John Vallejos',
  email: 'christian@inodepi.dev',
  bookingUrl: 'https://zcal.info/ApicTNfU3q7JZiNPLAa8',
  bookingId: '0801123c3450bef25bb3e49560f127280000dbb4ffa6eeedec0fc377f45f7a088bbaf31d3c33dc6a7447d1b9661b3bd4001eaaa17268e22aaaf6472bbc181792',
  bookingProxyUrl: 'https://n8n-production-a6b8e1f9.up.railway.app/webhook/inodepi-zoho-booking',
  githubUrl: 'https://github.com/inodepi',
  responseTime: 'Replies within one business day',
};

export const automationRepos: AutomationRepo[] = [
  {
    id: 'ai-lead-enrichment',
    title: 'AI Lead Enrichment',
    problem: 'Blind blasts burn the domain — 18% bounce, one follow-up, no send window.',
    stack: ['n8n', 'Google Sheets', 'Jina', 'AI model', 'Gmail'],
    summary:
      'Three n8n workflows enrich each lead from its own site, send 25 researched emails a day at 09:30 local, and follow up four times until someone replies.',
    repoUrl: '/lead-enrichment/',
    linkLabel: 'View the case study',
    featured: true,
    hue: 'blue',
  },
  {
    id: 'lead-intake',
    title: 'Lead Intake',
    problem: 'A form that only collects goes cold — the visitor waits and books with whichever contractor replies first.',
    stack: ['n8n', 'Google Sheets', 'Telegram', 'Gmail'],
    summary:
      'One submit writes the row, posts a Telegram alert and emails the lead a confirmation, with contact windows in their own timezone.',
    repoUrl: '/lead-intake/',
    linkLabel: 'View the case study',
    featured: true,
    hue: 'violet',
  },
  {
    id: 'dead-lead-retrieval',
    title: 'Dead Lead Retrieval',
    problem: 'Dormant leads die in the sheet — $600–$1,800/month left untouched.',
    stack: ['n8n', 'Google Sheets', 'OpenAI', 'Gmail', 'Discord'],
    summary:
      'A daily n8n run sends context-aware check-ins to dormant leads, flips the row to Sent and pings Discord with “{name} is haunting you”. A reply marks the row Replied.',
    repoUrl: '/dead-lead-retrieval/',
    linkLabel: 'View the case study',
    featured: true,
    hue: 'rose',
  },
  {
    id: 'ar-invoice-reminder-agent',
    title: 'AR Invoice Reminder',
    problem: 'Late invoices sit unchased — $3K+ tied up and 2 hrs/week of admin.',
    stack: ['n8n', 'OpenAI', 'Google Sheets', 'Gmail', 'Discord'],
    summary:
      'A daily n8n run computes days overdue, sends a tone-matched reminder signed from your inbox, writes the follow-up back to the row and pings Discord with the client, invoice and amount.',
    repoUrl: '/ar-invoice-reminder/',
    linkLabel: 'View the case study',
    featured: true,
    hue: 'amber',
  },
  {
    id: 'voice-receptionist',
    title: 'AI Voice Receptionist',
    problem: 'Missed calls and after-hours voicemails go to the next contractor.',
    stack: ['Retell', 'n8n', 'Gmail', 'Google Sheets'],
    summary:
      'Retell answers, qualifies one question at a time and spells the caller’s email back letter by letter. n8n emails the call summary and ballpark quote seconds after hangup. Talk to it in your browser on the Ridgeworks demo.',
    repoUrl: '/voice-receptionist/',
    linkLabel: 'View the case study',
    featured: true,
    hue: 'teal',
  },
  {
    id: 'websites-that-catch-the-lead',
    title: 'Websites that catch the lead',
    problem: 'A quote request that lands in a slow inbox goes to whoever replies first.',
    stack: ['Astro', 'Quote form', 'Retell', 'n8n'],
    summary:
      'A fast roofing site with a quote-request form, roof inspector, ballpark estimator and a live AI receptionist — built to catch the lead and hand it straight to the workflow.',
    repoUrl: '/demo/ridgeworks/',
    linkLabel: 'See the live demo',
    featured: true,
    hue: 'amber',
  },
];

/** Featured case studies shown on the homepage. */
export const featuredAutomationRepos = automationRepos.filter((repo) => repo.featured);

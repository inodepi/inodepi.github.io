// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// User Pages site, served from the domain root.
const SITE = process.env.SITE_URL ?? 'https://inodepi.github.io';
const BUILD_DATE = new Date().toISOString();

/** Build pages get their own priority and, where they have a film, a video entry. */
const BUILD_PAGES = {
  '/lead-intake/': {
    priority: 0.9,
    video: {
      title: 'Lead Intake — inodepi',
      description:
        'A five-field intake form that turns one submit into a spreadsheet row, a Discord alert and a signed confirmation email.',
      thumbnail_loc: '/videos/lead-intake.jpg',
      content_loc: '/videos/lead-intake.mp4',
      duration: 30,
    },
  },
  '/lead-enrichment/': {
    priority: 0.9,
    video: {
      title: 'AI Lead Enrichment — inodepi',
      description:
        'Three n8n workflows enrich each lead from its own site, send 25 researched emails a day at 09:30 in the prospect’s timezone, and follow up three times.',
      thumbnail_loc: '/videos/cold-outreach.jpg',
      content_loc: '/videos/cold-outreach.mp4',
      duration: 30,
    },
  },
  '/dead-lead-retrieval/': {
    priority: 0.9,
    video: {
      title: 'Dead Lead Retrieval — inodepi',
      description:
        'A daily n8n run reopens dormant leads with context-aware check-ins it sends itself, then pings Discord and marks replies.',
      thumbnail_loc: '/videos/dead-lead-retrieval.jpg',
      content_loc: '/videos/dead-lead-retrieval.mp4',
      duration: 30,
    },
  },
  '/ar-invoice-reminder/': {
    priority: 0.9,
    video: {
      title: 'AR Invoice Reminder — inodepi',
      description:
        'A daily n8n run computes days overdue, sends a tone-matched reminder signed from your inbox, logs the follow-up and pings Discord.',
      thumbnail_loc: '/videos/ar-invoice-reminder.jpg',
      content_loc: '/videos/ar-invoice-reminder.mp4',
      duration: 30,
    },
  },
  '/omnichannel-receptionist/': {
    priority: 0.8,
    video: {
      title: 'Omnichannel AI Receptionist — inodepi',
      description:
        'One n8n receptionist answers voice, SMS and chat, books real calendar slots and logs every thread.',
      thumbnail_loc: '/videos/omnichannel-receptionist.jpg',
      content_loc: '/videos/omnichannel-receptionist.mp4',
      duration: 30,
    },
  },
  '/voice-receptionist/': {
    priority: 0.8,
    video: {
      title: 'Speed-to-Lead: goodbye, then the inbox refreshes — inodepi',
      description:
        'Eighteen-second real recording: the AI receptionist says goodbye, the agent summary appears, then a Gmail refresh shows the new email with the call summary and ballpark quote.',
      thumbnail_loc: '/videos/speed-to-lead-live.jpg',
      content_loc: '/videos/speed-to-lead-live.mp4',
      duration: 18,
    },
  },
};

const SIDE_PROJECT_PAGES = ['/adblock-island/', '/happyfone-webui/', '/tippy-card-monte/'];

export default defineConfig({
  site: SITE,
  output: 'static',
  integrations: [
    sitemap({
      // Demo builds are noindex concept pages; keep them out of the sitemap.
      filter: (page) => !page.includes('/demo/') && !page.includes('/dashboard/'),
      serialize(item) {
        const path = new URL(item.url).pathname;

        if (path === '/') {
          return {
            ...item,
            lastmod: BUILD_DATE,
            changefreq: 'weekly',
            priority: 1.0,
            video: {
              title: 'Speed-to-Lead: goodbye, then the inbox refreshes — inodepi',
              description:
                'Eighteen-second real recording: the AI receptionist says goodbye, the agent summary appears, then a Gmail refresh shows the new email with the call summary and ballpark quote.',
              thumbnail_loc: `${SITE}/videos/speed-to-lead-live.jpg`,
              content_loc: `${SITE}/videos/speed-to-lead-live.mp4`,
              duration: 18,
            },
          };
        }

        if (BUILD_PAGES[path]) {
          const page = BUILD_PAGES[path];
          return {
            ...item,
            lastmod: BUILD_DATE,
            changefreq: 'monthly',
            priority: page.priority,
            video: {
              ...page.video,
              thumbnail_loc: new URL(page.video.thumbnail_loc, SITE).href,
              content_loc: new URL(page.video.content_loc, SITE).href,
            },
          };
        }

        if (SIDE_PROJECT_PAGES.includes(path)) {
          return { ...item, lastmod: BUILD_DATE, changefreq: 'monthly', priority: 0.7 };
        }

        return { ...item, lastmod: BUILD_DATE, changefreq: 'monthly', priority: 0.6 };
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

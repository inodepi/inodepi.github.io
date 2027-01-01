import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const read = (p: string) => readFileSync(new URL(`../dist/${p}`, import.meta.url), 'utf8');

const PAGES = [
  ['index.html', 'inodepi'],
  ['lead-intake/index.html', 'Lead Intake'],
  ['lead-enrichment/index.html', 'AI Lead Enrichment'],
  ['dead-lead-retrieval/index.html', 'Dead Lead Retrieval'],
  ['ar-invoice-reminder/index.html', 'AR Invoice Reminder'],
  ['voice-receptionist/index.html', 'AI Voice Receptionist'],
  ['websites/index.html', 'Websites'],
  ['ai-receptionist/index.html', 'AI receptionist'],
  ['missed-call-textback/index.html', 'Missed-call text-back'],
  ['quote-follow-up/index.html', 'Quote follow-up'],
  ['guides/missed-calls-cost/index.html', 'What missed calls cost'],
  ['guides/quote-follow-up-sequence/index.html', 'quote follow-up sequence'],
  ['fit-questions/index.html', 'Fit questions'],
] as const;

for (const [file, needle] of PAGES) {
  test(`${file} renders and names the build`, () => {
    const html = read(file);
    assert.match(html, new RegExp(needle, 'i'));
  });
}

test('build pages embed a video and a caption track', () => {
  for (const file of ['lead-intake/index.html', 'dead-lead-retrieval/index.html', 'ar-invoice-reminder/index.html']) {
    const html = read(file);
    assert.match(html, /<video[\s>]/, `${file} has a video`);
    assert.match(html, /<track[^>]+kind="captions"/, `${file} has captions`);
  }
});

test('sitemap lists the case studies and websites, and excludes demo pages', () => {
  const xml = read('sitemap-0.xml');
  for (const path of ['/lead-intake/', '/lead-enrichment/', '/dead-lead-retrieval/', '/ar-invoice-reminder/', '/voice-receptionist/', '/websites/']) {
    assert.ok(xml.includes(`https://inodepi.dev${path}`), `sitemap includes ${path}`);
  }
  assert.doesNotMatch(xml, /\/demo\//, 'demo pages are excluded');
});

test('sitemap carries priority and video entries', () => {
  const xml = read('sitemap-0.xml');
  assert.match(xml, /<priority>1\.0<\/priority>/);
  assert.match(xml, /<video:video>/);
  assert.match(xml, /<video:content_loc>/);
});

test('SEO solution and guide pages carry schema and appear in the sitemap', () => {
  assert.match(read('ai-receptionist/index.html'), /"@type":"Service"/);
  assert.match(read('missed-call-textback/index.html'), /"@type":"Service"/);
  assert.match(read('quote-follow-up/index.html'), /"@type":"Service"/);
  assert.match(read('guides/missed-calls-cost/index.html'), /"@type":"Article"/);
  assert.match(read('guides/quote-follow-up-sequence/index.html'), /"@type":"Article"/);
  const xml = read('sitemap-0.xml');
  for (const path of ['/ai-receptionist/', '/missed-call-textback/', '/quote-follow-up/', '/guides/missed-calls-cost/', '/guides/quote-follow-up-sequence/']) {
    assert.ok(xml.includes(`https://inodepi.dev${path}`), `sitemap includes ${path}`);
  }
  const home = read('index.html');
  for (const href of ['/ai-receptionist/', '/missed-call-textback/', '/quote-follow-up/', '/guides/missed-calls-cost/', '/guides/quote-follow-up-sequence/']) {
    assert.ok(home.includes(`href="${href}"`), `homepage links to ${href}`);
  }
});

test('fit questions page embeds the Google Form', () => {
  const html = read('fit-questions/index.html');
  assert.match(html, /docs\.google\.com\/forms\/d\/e\/1FAIpQLSepXaH62h_0Wv-Y3aOTNb9Ma2vVJIGqd9Voc9zROz0pBMe3Bg\/viewform\?embedded=true/);
  assert.match(html, /<iframe/);
  assert.match(read('sitemap-0.xml'), /https:\/\/inodepi\.dev\/fit-questions\//);
});

test('llms.txt exists and names the builds', () => {
  const file = new URL('../dist/llms.txt', import.meta.url);
  assert.ok(existsSync(file), 'llms.txt is published');
  const txt = readFileSync(file, 'utf8');
  for (const name of ['Lead Intake', 'AI Lead Enrichment', 'Dead Lead Retrieval', 'AR Invoice Reminder', 'Websites']) {
    assert.ok(txt.includes(name), `llms.txt names ${name}`);
  }
});

test('homepage carries ProfessionalService schema with the founder name and no invisible FAQ', () => {
  const html = read('index.html');
  assert.match(html, /"@type":"ProfessionalService"/);
  assert.match(html, /"name":"Christian John Vallejos"/);
  assert.doesNotMatch(html, /"@type":"FAQPage"/);
});

test('bilingual receptionist demo builds with live call, rough prices, and no fictional label', () => {
  const html = read('demo/receptionist/index.html');
  for (const needle of [
    'data-webcall',
    'inodepi-receptionist-web-call',
    'Live demo',
    'English at Tagalog',
    'Kausapin mo',
    '₱8k–₱12k',
    '₱15k–₱25k',
    'Taglish',
    'recorded',
  ]) {
    assert.ok(html.includes(needle), `receptionist demo includes ${needle}`);
  }
  assert.match(html, /name="robots" content="noindex, nofollow"/);
  assert.doesNotMatch(html, /Fictional/);
  assert.match(html, /class="site-header"/, 'demo page uses the main site header/theme');
  assert.match(html, /data-theme-toggle/, 'demo page has the site theme toggle');
  const home = read('index.html');
  assert.match(home, /\/demo\/receptionist\/#try/);
  assert.match(home, /data-webcall/, 'homepage hero includes the live call widget');
});

test('Ridgeline roofing demo builds, is noindex, and is linked from homepage and websites', () => {
  const demo = read('demo/ridgeworks/index.html');
  assert.match(demo, /Ridgeline/);
  assert.match(demo, /name="robots" content="noindex, nofollow"/);
  assert.match(demo, /data-demo-form/);
  assert.match(demo, /Roof inspector|roof-stage/);
  const home = read('index.html');
  assert.match(home, /\/demo\/ridgeworks\//);
  assert.match(demo, /github\.com\/inodepi\/ridgeworks-ai-receptionist/);
  const websites = read('websites/index.html');
  assert.match(websites, /\/demo\/ridgeworks\//);
  assert.ok(existsSync(new URL('../dist/websites/ridgeworks.jpg', import.meta.url)), 'preview card exists');
});

test('homepage is a portfolio with no sales funnel or extras', () => {
  const html = read('index.html');
  for (const needle of ['id="work"', 'id="about"', 'id="contact"', 'zcal.info/ApicTNfU3q7JZiNPLAa8']) {
    assert.ok(html.includes(needle), `homepage includes ${needle}`);
  }
  assert.match(html, /href="\/fit-questions\/"/, 'homepage links to fit questions');
  assert.match(html, /data-booking-id/, 'themed Zoho booking widget is present');
  assert.match(html, /n8n-production-a6b8e1f9\.up\.railway\.app\/webhook\/inodepi-zoho-booking/, 'booking proxy URL is present');
  assert.match(html, /AI receptionist \+ follow-up systems for local service businesses/, 'positioning hero is present');
  assert.match(html, /href="\/demo\/receptionist\/#try"[^>]*>Talk to my AI receptionist/, 'hero links straight to the live bilingual receptionist');
  assert.ok(html.indexOf('node/voice-receptionist') < html.indexOf('node/ai-lead-enrichment'), 'voice receptionist card sits first');
  for (const gone of ['id="pricing"', '$599', '$399', '$1,799', 'extras/', 'cal.com', 'Cal.com']) {
    assert.ok(!html.includes(gone), `homepage excludes ${gone}`);
  }
});

test('homepage showcases the selected case studies', () => {
  const html = read('index.html');
  for (const id of ['voice-receptionist', 'websites-that-catch-the-lead', 'ai-lead-enrichment', 'lead-intake', 'dead-lead-retrieval', 'ar-invoice-reminder-agent']) {
    assert.ok(html.includes(`node/${id}`), `card ${id} present`);
  }
});

test('removed extras and sales pages are not built', () => {
  for (const page of ['extras', 'omnichannel-receptionist', 'adblock-island', 'tippy-card-monte', 'happyfone-webui', 'roofers']) {
    assert.ok(!existsSync(new URL(`../dist/${page}/index.html`, import.meta.url)), `${page} page is gone`);
  }
});

test('privacy page exists and demo page has its own social card + canonical', () => {
  assert.match(read('privacy/index.html'), /What I collect and why/);
  const demo = read('demo/ridgeworks/index.html');
  assert.match(demo, /rel="canonical" href="https:\/\/inodepi\.dev\/demo\/ridgeworks\/"/);
  assert.match(demo, /property="og:image" content="https:\/\/inodepi\.dev\/demo\/ridgeworks\/og\.jpg"/);
});

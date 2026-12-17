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
  ['extras/index.html', 'Extras'],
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

test('sitemap lists the five builds and excludes demo pages', () => {
  const xml = read('sitemap-0.xml');
  for (const path of ['/lead-intake/', '/lead-enrichment/', '/dead-lead-retrieval/', '/ar-invoice-reminder/', '/extras/']) {
    assert.ok(xml.includes(`https://inodepi.github.io${path}`), `sitemap includes ${path}`);
  }
  assert.doesNotMatch(xml, /\/demo\//, 'demo pages are excluded');
});

test('sitemap carries priority and video entries', () => {
  const xml = read('sitemap-0.xml');
  assert.match(xml, /<priority>1\.0<\/priority>/);
  assert.match(xml, /<video:video>/);
  assert.match(xml, /<video:content_loc>/);
});

test('llms.txt exists and names the builds', () => {
  const file = new URL('../dist/llms.txt', import.meta.url);
  assert.ok(existsSync(file), 'llms.txt is published');
  const txt = readFileSync(file, 'utf8');
  for (const name of ['Lead Intake', 'AI Lead Enrichment', 'Dead Lead Retrieval', 'AR Invoice Reminder']) {
    assert.ok(txt.includes(name), `llms.txt names ${name}`);
  }
});

test('homepage carries Organization schema with the founder name and no invisible FAQ', () => {
  const html = read('index.html');
  assert.match(html, /"@type":"ProfessionalService"/);
  assert.match(html, /"name":"Christian John Vallejos"/);
  assert.doesNotMatch(html, /"@type":"FAQPage"/);
});

test('Ridgeline roofing demo builds, is noindex, and is linked from homepage and extras', () => {
  const demo = read('demo/ridgeworks/index.html');
  assert.match(demo, /Ridgeline/);
  assert.match(demo, /name="robots" content="noindex, nofollow"/);
  assert.match(demo, /data-demo-form/);
  assert.match(demo, /Roof inspector|roof-stage/);
  const home = read('index.html');
  assert.match(home, /\/demo\/ridgeworks\//);
  assert.match(demo, /github\.com\/inodepi\/ridgeworks-ai-receptionist/);
  const extras = read('extras/index.html');
  assert.match(extras, /\/demo\/ridgeworks\//);
  assert.ok(existsSync(new URL('../dist/websites/ridgeworks.jpg', import.meta.url)), 'preview card exists');
});

test('homepage carries the umbrella identity, pricing ladder, and other-systems note', () => {
  const html = read('index.html');
  assert.match(html, /automation systems &amp; websites for home services/i);
  for (const needle of ['id="pricing"', '$599', '$399', 'from $1,200', '$1,799', 'I do other systems too', 'Founding-client price', '#work']) {
    assert.ok(html.includes(needle), `homepage includes ${needle}`);
  }
  assert.ok(!html.includes('/roofers/'), 'no roofers links remain');
  assert.ok(!existsSync(new URL('../dist/roofers/index.html', import.meta.url)), 'roofers page is gone');
});

test('homepage showcases only the two live proof cards', () => {
  const html = read('index.html');
  for (const id of ['voice-receptionist', 'websites-that-catch-the-lead']) {
    assert.ok(html.includes(`node/${id}`), `card ${id} present`);
  }
  for (const id of ['ai-lead-enrichment', 'lead-intake', 'dead-lead-retrieval', 'ar-invoice-reminder-agent']) {
    assert.ok(!html.includes(`node/${id}`), `old card ${id} removed`);
  }
  assert.ok(html.indexOf('node/voice-receptionist') < html.indexOf('node/websites-that-catch-the-lead'));
});

test('privacy page exists and demo page has its own social card + canonical', () => {
  assert.match(read('privacy/index.html'), /What I collect and why/);
  const demo = read('demo/ridgeworks/index.html');
  assert.match(demo, /rel="canonical" href="https:\/\/inodepi\.github\.io\/demo\/ridgeworks\/"/);
  assert.match(demo, /property="og:image" content="https:\/\/inodepi\.github\.io\/demo\/ridgeworks\/og\.jpg"/);
});

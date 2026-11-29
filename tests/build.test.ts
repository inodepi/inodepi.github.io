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

test('homepage carries Organization and FAQ schema', () => {
  const html = read('index.html');
  assert.match(html, /"@type":"ProfessionalService"/);
  assert.match(html, /"@type":"FAQPage"/);
});

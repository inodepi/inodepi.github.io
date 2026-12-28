import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const src = join(root, 'src');
const read = (p: string) => readFileSync(p, 'utf8');

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });

test('header carries the theme toggle', () => {
  const html = read(join(dist, 'index.html'));
  const header = html.match(/<header[\s\S]*?<\/header>/)?.[0] ?? '';
  assert.match(header, /data-theme-toggle/);
});

test('Ridgeworks demo form includes a server-checked honeypot field', () => {
  const html = read(join(dist, 'demo/ridgeworks/index.html'));
  assert.match(html, /data-demo-hp/);
  assert.match(html, /name="website"/);
});

test('dead dashboard page is removed', () => {
  assert.ok(!existsSync(join(dist, 'dashboard/index.html')), 'dashboard page should not be built');
});

test('orphaned vertical demo pages and their video are removed', () => {
  for (const page of ['demo/dental', 'demo/law', 'demo/roofing']) {
    assert.ok(!existsSync(join(dist, page, 'index.html')), `${page} should not be built`);
  }
  assert.ok(!existsSync(join(dist, 'videos/intake-real.mp4')), 'intake-real video should be removed');
});

test('unused hero videos are not shipped', () => {
  for (const video of ['lead-enrichment.mp4', 'websites.mp4']) {
    assert.ok(!existsSync(join(dist, 'videos', video)), `${video} should not be shipped`);
  }
});

test('dead Plausible analytics calls are removed from source', () => {
  const offenders = walk(src).filter((file) => /\.(astro|ts|js|css)$/.test(file) && read(file).includes('plausible'));
  assert.deepEqual(offenders, []);
});

test('contact uses the themed Zoho Calendar booking widget instead of Cal.com', () => {
  const source = read(join(src, 'components/Contact.astro'));
  assert.match(source, /bookingId/);
  assert.match(source, /data-booking/);
  assert.match(source, /data-proxy-url/);
  assert.doesNotMatch(source, /<iframe/);
  assert.doesNotMatch(source, /cal\.com/i);
  const config = read(join(src, 'data/projects.ts'));
  assert.match(config, /bookingProxyUrl/);
  assert.doesNotMatch(config, /cal\.com/i);
});

test('Ridgeworks follow-up copy no longer mentions a $599 pilot', () => {
  const html = read(join(dist, 'demo/ridgeworks/index.html'));
  assert.doesNotMatch(html, /\$599/);
});

test('README and DESIGN match the shipped site', () => {
  const readme = read(join(root, 'README.md'));
  const design = read(join(root, 'DESIGN.md'));
  assert.doesNotMatch(readme, /15 researched emails/);
  assert.doesNotMatch(readme, /follow up three times/);
  assert.doesNotMatch(readme, /\bCapabilities\b/);
  assert.doesNotMatch(readme, /QGD295ZxiiE8NKV0/);
  assert.doesNotMatch(design, /four fictional demo builds/);
  assert.doesNotMatch(design, /homepage shows the four systems/);
});

test('every internal link in dist resolves to a file and every #anchor exists', () => {
  const files = walk(dist);
  const htmlFiles = files.filter((file) => file.endsWith('.html'));
  const htmlCache = new Map<string, string>();
  const getHtml = (file: string) => {
    if (!htmlCache.has(file)) htmlCache.set(file, read(file));
    return htmlCache.get(file)!;
  };

  const resolveTarget = (fromFile: string, raw: string): string | null => {
    let u = raw;
    const hashAt = u.indexOf('#');
    if (hashAt >= 0) u = u.slice(0, hashAt);
    u = u.split('?')[0];
    if (!u) return fromFile;
    if (!u.startsWith('/')) {
      const relDir = relative(dist, dirname(fromFile));
      u = '/' + join(relDir, u);
    }
    const candidate = join(dist, decodeURIComponent(u));
    if (existsSync(candidate) && statSync(candidate).isDirectory()) {
      const index = join(candidate, 'index.html');
      return existsSync(index) ? index : null;
    }
    if (existsSync(candidate)) return candidate;
    const index = join(candidate, 'index.html');
    return existsSync(index) ? index : null;
  };

  const broken: string[] = [];
  for (const file of htmlFiles) {
    const html = getHtml(file);
    for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const raw = m[1];
      if (/^(https?:|mailto:|tel:|data:|javascript:)/i.test(raw)) continue;
      if (/[$`{}\s]/.test(raw)) continue;
      const target = resolveTarget(file, raw);
      if (!target) {
        broken.push(`${relative(dist, file)} -> ${raw} (missing file)`);
        continue;
      }
      const hashAt = raw.indexOf('#');
      if (hashAt >= 0 && target.endsWith('.html')) {
        const hash = decodeURIComponent(raw.slice(hashAt + 1));
        // Client-side routers use #/route hashes; those are not element ids.
        if (hash && !hash.startsWith('/')) {
          const targetHtml = getHtml(target);
          const idPattern = new RegExp(`(?:id|name)="${hash.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`);
          if (!idPattern.test(targetHtml)) {
            broken.push(`${relative(dist, file)} -> ${raw} (missing #${hash} in ${relative(dist, target)})`);
          }
        }
      }
    }
  }
  assert.deepEqual([...new Set(broken)], []);
});

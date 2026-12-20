// After `astro build`: the CSP in public/_headers has no 'unsafe-inline', so the HTML must not carry inline scripts, inline
// styles or style attributes, and it must not load anything from another origin except Google Analytics' gtag.js. Also checks that the site never ships files
// at paths that other Workers on cycleuni.com own (their routes win, so such files would be dead and misleading).
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const walk = (dir) => readdirSync(dir).flatMap((name) => {
  const path = join(dir, name);
  return statSync(path).isDirectory() ? walk(path) : [path];
});
const files = walk(dist).map((path) => ({ path, rel: relative(dist, path) }));
const problems = [];

for (const { rel } of files) {
  if (/^(account|about)(\/|\.|$)/.test(rel) || rel.startsWith('.well-known/')) problems.push(`${rel}: path belongs to another Worker`);
}
for (const { path, rel } of files.filter((f) => f.rel.endsWith('.html'))) {
  const html = readFileSync(path, 'utf8');
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (!/\bsrc=/.test(m[1]) && !/type="application\/ld\+json"/.test(m[1])) problems.push(`${rel}: inline <script>`);
  }
  if (/<style\b/.test(html)) problems.push(`${rel}: inline <style>`);
  if (/\sstyle="/.test(html)) problems.push(`${rel}: style attribute`);
  for (const m of html.matchAll(/<(?:script|link|img|source)\b[^>]*\b(?:src|href|srcset)="(https?:)?\/\/[^"]*"/g)) {
    const allowed = /<link\b[^>]*rel="(canonical|alternate)"/.test(m[0]) || m[0].includes('src="https://www.googletagmanager.com/gtag/js?id=G-PYHFPMWCZV"');
    if (!allowed) problems.push(`${rel}: loads from another origin: ${m[0]}`);
  }
}

// SEO files: every built page except the 404 is in the sitemap (and nothing else is), robots.txt points to it, the icons
// exist, and each page's JSON-LD parses.
const pagePaths = files.filter((f) => f.rel.endsWith('index.html')).map((f) => '/' + f.rel.replace(/index\.html$/, ''));
const sitemap = files.some((f) => f.rel === 'sitemap.xml') ? readFileSync(join(dist, 'sitemap.xml'), 'utf8') : '';
const locs = [...sitemap.matchAll(/<loc>https:\/\/cycleuni\.com([^<]*)<\/loc>/g)].map((m) => m[1]);
for (const path of pagePaths) if (!locs.includes(path)) problems.push(`sitemap.xml: missing ${path}`);
for (const path of locs) if (!pagePaths.includes(path)) problems.push(`sitemap.xml: lists ${path}, which is not a page`);
if (!/^Sitemap: https:\/\/cycleuni\.com\/sitemap\.xml$/m.test(readFileSync(join(dist, 'robots.txt'), 'utf8'))) problems.push('robots.txt: no Sitemap line');
for (const icon of ['favicon.ico', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'site.webmanifest']) {
  if (!files.some((f) => f.rel === icon)) problems.push(`${icon}: missing`);
}
for (const { path, rel } of files.filter((f) => f.rel.endsWith('.html'))) {
  for (const m of readFileSync(path, 'utf8').matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch (e) { problems.push(`${rel}: JSON-LD does not parse: ${e.message}`); }
  }
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`verify-dist: ${files.length} files OK`);

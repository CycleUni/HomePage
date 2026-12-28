// After `astro build`: the CSP in public/_headers has no 'unsafe-inline', so the HTML must not carry inline scripts, inline
// styles or style attributes, and it must not load anything from another origin (Google Analytics comes from /metrics/, Cloudflare's Google tag
// gateway on this domain). Also checks that the site never ships files at paths that the gateway or other Workers on cycleuni.com
// own (they answer first, so such files would be dead and misleading).
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { gzipSync } from 'node:zlib';

const dist = new URL('../dist/', import.meta.url).pathname;
const walk = (dir) => readdirSync(dir).flatMap((name) => {
  const path = join(dir, name);
  return statSync(path).isDirectory() ? walk(path) : [path];
});
const files = walk(dist).map((path) => ({ path, rel: relative(dist, path) }));
const problems = [];

for (const { rel } of files) {
  if (/^(account|about|metrics)(\/|\.|$)/.test(rel) || rel.startsWith('.well-known/')) problems.push(`${rel}: path is answered by something else (README)`);
}
for (const { path, rel } of files.filter((f) => f.rel.endsWith('.html'))) {
  const html = readFileSync(path, 'utf8');
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (!/\bsrc=/.test(m[1]) && !/type="application\/ld\+json"/.test(m[1])) problems.push(`${rel}: inline <script>`);
  }
  if (/<style\b/.test(html)) problems.push(`${rel}: inline <style>`);
  if (/\sstyle="/.test(html)) problems.push(`${rel}: style attribute`);
  for (const m of html.matchAll(/<(?:script|link|img|source)\b[^>]*\b(?:src|href|srcset)="(https?:)?\/\/[^"]*"/g)) {
    const allowed = /<link\b[^>]*rel="(canonical|alternate)"/.test(m[0]);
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

// Every page says where its Markdown version is, and that file and the index are there and list each other (scripts/build-md.mjs).
for (const page of pagePaths) {
  const html = readFileSync(join(dist, page, 'index.html'), 'utf8');
  const index = page.startsWith('/en/') ? 'en/llms.txt' : 'llms.txt';
  const md = `https://cycleuni.com${page}index.md`;
  if (!html.includes(`<link rel="alternate" type="text/markdown" href="${md}">`)) problems.push(`${page}: no link to its Markdown version`);
  if (!html.includes(`<link rel="describedby" type="text/plain" href="/${index}">`)) problems.push(`${page}: no link to ${index}`);
  if (!files.some((f) => `/${f.rel}` === `${page}index.md`)) problems.push(`${page}index.md: missing`);
  if (!files.some((f) => f.rel === index) || !readFileSync(join(dist, index), 'utf8').includes(`(${md})`)) problems.push(`${index}: does not list ${md}`);
}

// Google Analytics runs only on the pages the privacy policy lists (cycleuni.com/about/privacy, section 10A), and on all of them.
const ANALYTICS = ['', 'unibooks/', 'unicou/', 'en/', 'en/unibooks/', 'en/unicou/'].map((p) => `${p}index.html`);
for (const { path, rel } of files.filter((f) => f.rel.endsWith('.html'))) {
  const loads = /googletagmanager\.com|src="\/metrics\/|\/analytics\.js/.test(readFileSync(path, 'utf8'));
  if (loads !== ANALYTICS.includes(rel)) problems.push(`${rel}: ${loads ? 'loads' : 'does not load'} Google Analytics, unlike section 10A of the privacy policy`);
}

// Pages must stay no-cache: a page a browser keeps shows old words after a deploy, and asks for built files that are gone.
const cacheRules = readFileSync(join(dist, '_headers'), 'utf8').split(/\n(?=\/)/).filter((rule) => /^ +Cache-Control:(?! no-cache$)/m.test(rule)).map((rule) => rule.split('\n')[0].trim());
for (const page of [...pagePaths, '/404']) {
  for (const rule of cacheRules) {
    if (rule.endsWith('*') ? page.startsWith(rule.slice(0, -1)) : page === rule) problems.push(`_headers: the rule ${rule} also caches the page ${page}`);
  }
}

// Weight and images. A build over a limit fails, so a page cannot quietly get slower; Workers Builds runs this too, so such a
// build is not deployed either. The limits sit a little above today's heaviest page (printed at the end): when a page has a good
// reason to be heavier, raise the limit in the same change. How fast the pages are in a real browser, and their accessibility, is
// scripts/lighthouse.mjs, run on GitHub.
const KB = 1024;
const LIMITS = {
  code: 24 * KB, // one page's HTML, CSS and JavaScript from this site, gzipped
  eager: 80 * KB, // the images a page loads at once (no loading="lazy")
  images: 400 * KB, // every image on a page
  image: 70 * KB, // one image
};
const local = (url) => files.find((f) => `/${f.rel}` === url);
const heaviest = { code: 0, eager: 0, images: 0, image: 0 };
const weigh = (rel, what, bytes, name = '') => {
  heaviest[what] = Math.max(heaviest[what], bytes);
  if (bytes > LIMITS[what]) problems.push(`${rel}: ${name || what} is ${Math.ceil(bytes / KB)} KB, over the ${LIMITS[what] / KB} KB limit`);
};
const usedText = files.filter((f) => /\.(html|css|js)$/.test(f.rel)).map((f) => readFileSync(f.path, 'utf8')).join('\n');
for (const { path, rel } of files.filter((f) => f.rel.endsWith('.html'))) {
  const html = readFileSync(path, 'utf8');
  const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
  let code = gzipSync(html).length;
  for (const [tag] of html.matchAll(/<(?:script|link)\b[^>]*>/g)) {
    const url = /^<link/.test(tag) ? (attr(tag, 'rel') === 'stylesheet' ? attr(tag, 'href') : undefined) : attr(tag, 'src');
    if (url && local(url)) code += gzipSync(readFileSync(local(url).path)).length;
  }
  weigh(rel, 'code', code);
  const images = new Map(); // address -> loaded at once
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    const src = attr(tag, 'src');
    if (!/\salt(=|\s|>)/.test(tag)) problems.push(`${rel}: <img> without alt: ${src}`);
    // The logos on the brand page sit in boxes of a fixed shape, so nothing moves when they load.
    if (!src?.startsWith('/brand/kit/') && (!attr(tag, 'width') || !attr(tag, 'height'))) problems.push(`${rel}: <img> without width and height: ${src}`);
    if (!local(src)) problems.push(`${rel}: <img> file is missing: ${src}`);
    else images.set(src, images.get(src) || attr(tag, 'loading') !== 'lazy');
  }
  const size = (list) => list.reduce((sum, src) => sum + statSync(local(src).path).size, 0);
  for (const src of images.keys()) weigh(rel, 'image', size([src]), src);
  weigh(rel, 'images', size([...images.keys()]));
  weigh(rel, 'eager', size([...images].filter(([, eager]) => eager).map(([src]) => src)));
}
// Screenshots nobody shows any more should leave the repository (src/lib/shots.ts puts every file of the folder in the build).
for (const { rel } of files.filter((f) => /^_astro\/.*\.(webp|png|jpe?g|avif|svg)$/.test(f.rel))) {
  if (!usedText.includes(`/${rel}`)) problems.push(`${rel}: no page uses it, remove it from src/assets/`);
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`verify-dist: ${files.length} files OK; heaviest: ${Object.keys(LIMITS).map((k) => `${k} ${Math.ceil(heaviest[k] / KB)}/${LIMITS[k] / KB} KB`).join(', ')}`);

// Speed and accessibility in a real browser: `npm run lighthouse` for both, or `npm run lighthouse -- speed` (or accessibility).
// GitHub runs it on every pull request and on main (.github/workflows/check.yml). Needs Chrome; Lighthouse itself is fetched
// with npx at the version below, so it is not a dependency of the site and Cloudflare's builds do not install it.
// - Serves the built site with `wrangler dev`, the real Static Assets behaviour with public/_headers (so also the CSP).
// - Accessibility: every page in the sitemap and the 404 page, in light and in dark, must score 100.
// - Speed: the pages in SPEED_PAGES, Lighthouse's simulated mid-range phone on slow 4G, the median of three runs.
// Google Analytics is blocked, so these visits never reach the site's statistics; its own cost is therefore not measured.
import { spawn, spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const LIGHTHOUSE = 'lighthouse@13.9.1';
const PORT = 8788;
const BASE = `http://localhost:${PORT}`;
const SPEED_PAGES = ['/', '/unibooks/', '/unicou/']; // the pages with screenshots; the others are text
const SPEED_LIMITS = { score: 90, lcp: 2500, cls: 0.1, tbt: 200 }; // LCP and TBT in ms

// Reduced motion shows every section at once (src/scripts/reveal.ts); a section still waiting to fade in would not be checked.
const CHROME = ['--headless=new', '--no-sandbox', '--force-prefers-reduced-motion'];
const DARK = '--force-dark-mode';
const only = process.argv[2];
if (only && only !== 'speed' && only !== 'accessibility') throw new Error(`Unknown check: ${only}`);
const problems = [];

async function lighthouse(path, category, flags = []) {
  const args = ['--yes', LIGHTHOUSE, BASE + path, '--quiet', '--output=json', '--output-path=stdout', `--only-categories=${category}`,
    '--blocked-url-patterns=*/metrics/*', '--blocked-url-patterns=*googletagmanager.com*', '--blocked-url-patterns=*google-analytics.com*', `--chrome-flags=${[...CHROME, ...flags].join(' ')}`];
  const child = spawn('npx', args, { stdio: ['ignore', 'pipe', 'inherit'] });
  let out = '';
  child.stdout.setEncoding('utf8').on('data', (chunk) => { out += chunk; });
  const code = await new Promise((resolve) => child.on('close', resolve));
  if (code !== 0) throw new Error(`Lighthouse stopped with code ${code} on ${path}`);
  const report = JSON.parse(out);
  if (report.runtimeError) throw new Error(`${path}: ${report.runtimeError.message}`);
  return report;
}

async function accessibility(path, theme) {
  const report = await lighthouse(path, 'accessibility', theme === 'dark' ? [DARK] : []);
  const { score, auditRefs } = report.categories.accessibility;
  console.log(`accessibility ${theme.padEnd(5)} ${Math.round(score * 100)}  ${path}`);
  for (const { id, weight } of auditRefs) {
    const audit = report.audits[id];
    if (!weight || audit.score === null || audit.score === 1) continue;
    const where = (audit.details?.items ?? []).slice(0, 5).map((item) => `\n    ${item.node?.selector ?? ''}  ${item.node?.explanation?.split('\n').at(-1).trim() ?? ''}`);
    problems.push(`${path} (${theme}): ${audit.title} [${id}]${where.join('')}`);
  }
}

const median = (values) => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];

async function speed(path) {
  const runs = [];
  for (let i = 0; i < 3; i++) runs.push(await lighthouse(path, 'performance'));
  const value = (id) => median(runs.map((r) => r.audits[id].numericValue));
  const got = {
    score: Math.round(median(runs.map((r) => r.categories.performance.score)) * 100),
    lcp: Math.round(value('largest-contentful-paint')),
    cls: Number(value('cumulative-layout-shift').toFixed(3)),
    tbt: Math.round(value('total-blocking-time')),
  };
  console.log(`speed ${got.score}  LCP ${got.lcp} ms  CLS ${got.cls}  TBT ${got.tbt} ms  ${path}`);
  if (got.score < SPEED_LIMITS.score) problems.push(`${path}: speed score ${got.score}, under ${SPEED_LIMITS.score}`);
  for (const id of ['lcp', 'cls', 'tbt']) if (got[id] > SPEED_LIMITS[id]) problems.push(`${path}: ${id.toUpperCase()} ${got[id]}, over ${SPEED_LIMITS[id]}`);
}

/** The dark checks mean nothing if Chrome ignores the flag: the site's own theme switch must say it is dark. */
function checkDarkFlag() {
  const chrome = spawnSync(process.env.CHROME_PATH ?? 'google-chrome', [...CHROME, DARK, '--dump-dom', `${BASE}/404`], { encoding: 'utf8' });
  const button = chrome.stdout?.match(/<button[^>]*id="theme-switch"[^>]*>/)?.[0] ?? '';
  if (!button.includes('aria-pressed="true"')) problems.push(`Chrome did not open the site in dark, so the dark checks are not valid (${chrome.error?.message ?? (button || 'no theme switch found')})`);
}

// Its own process group, so that stopping it also stops the workerd process under it.
const server = spawn('npx', ['wrangler', 'dev', '--port', String(PORT)], { stdio: ['ignore', 'ignore', 'inherit'], detached: true });
try {
  for (let tries = 0; ; tries++) {
    if (await fetch(BASE).then((r) => r.ok, () => false)) break;
    if (tries === 60 || server.exitCode !== null) throw new Error('wrangler dev did not start');
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
  const sitemap = readFileSync(new URL('../dist/sitemap.xml', import.meta.url), 'utf8');
  const pages = [...sitemap.matchAll(/<loc>https:\/\/cycleuni\.com([^<]*)<\/loc>/g)].map((m) => m[1]).concat('/404');

  if (only !== 'accessibility') {
    for (const path of SPEED_PAGES) await speed(path); // one at a time: other work on the machine would slow the page down
  }
  if (only !== 'speed') {
    checkDarkFlag();
    const queue = pages.flatMap((path) => [[path, 'light'], [path, 'dark']]);
    await Promise.all([1, 2, 3, 4].map(async () => {
      for (let job; (job = queue.shift()); ) await accessibility(...job);
    }));
  }
} finally {
  try { process.kill(-server.pid); } catch { /* already stopped */ }
}

if (problems.length) {
  console.error(`\n${problems.join('\n')}`);
  process.exit(1);
}
console.log('lighthouse: OK');

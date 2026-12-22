import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
const BASE = 'http://localhost:4321', OUT = 'shots';
mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const server = spawn('python3', ['-m', 'http.server', '4321', '-d', 'dist'], { stdio: 'ignore' });
const chrome = spawn('google-chrome', ['--headless=new', '--no-sandbox', '--remote-debugging-port=9333', '--user-data-dir=/tmp/cprof', 'about:blank'], { stdio: 'ignore' });
let target;
for (let i = 0; i < 40 && !target; i++) { await sleep(500); target = await fetch('http://127.0.0.1:9333/json/list').then((r) => r.json()).then((l) => l.find((t) => t.type === 'page'), () => null); }
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const waits = new Map(); const events = [];
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id) { waits.get(d.id)(d); waits.delete(d.id); } else events.push(d.method); };
const send = (method, params = {}) => new Promise((r) => { waits.set(++id, (d) => { if (d.error) console.log(method, d.error.message); r(d.result); }); ws.send(JSON.stringify({ id, method, params })); });
const ev = async (expression) => { const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) console.log(r.exceptionDetails.exception?.description); return r.result.value; };
await send('Page.enable'); await send('Network.enable'); await send('Network.setBlockedURLs', { urls: ['*googletagmanager*', '*google-analytics*'] });
async function shot(name, path, w, h, dark, full) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: w < 500 ? 2 : 1, mobile: w < 500 });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: dark ? 'dark' : 'light' }, { name: 'prefers-reduced-motion', value: 'reduce' }] });
  events.length = 0;
  await send('Page.navigate', { url: 'about:blank' }); await sleep(100); events.length = 0;
  await send('Page.navigate', { url: BASE + path });
  for (let i = 0; i < 60 && !events.includes('Page.loadEventFired'); i++) await sleep(100);
  const info = await ev(`(async()=>{const im=[...document.images];im.forEach(i=>i.loading='eager');await Promise.all(im.map(i=>i.decode().catch(()=>0)));await document.fonts.ready;
    return {w:document.documentElement.scrollWidth,h:document.documentElement.scrollHeight,y:Math.round(scrollY),
    over:[...document.querySelectorAll('main *')].filter(e=>e.getBoundingClientRect().right>innerWidth+1&&!e.closest('.cycle')).slice(0,3).map(e=>e.className||e.tagName),
    buttons:[...document.querySelectorAll('.hero .button')].map(b=>{const r=b.getBoundingClientRect();return [b.textContent.trim(),b.getAttribute('href'),Math.round(r.top),Math.round(r.bottom)]})}})()`);
  console.log(name, JSON.stringify(info));
  await sleep(150);
  const clip = full ? { captureBeyondViewport: true, clip: { x: 0, y: 0, width: w, height: info.h, scale: 1 } } : {};
  const { data } = await send('Page.captureScreenshot', { format: 'webp', quality: 78, ...clip });
  for (let i = 0; i < data.length; i += 8000) console.log(`IMG ${name} ${data.slice(i, i + 8000)}`);
}
for (const [l, p] of [['zh', '/'], ['en', '/en/']]) for (const dark of [false, true]) {
  const d = dark ? '-dark' : '';
  await shot(`home-${l}-desktop${d}`, p, 1280, 800, dark); await shot(`home-${l}-mobile${d}`, p, 390, 844, dark);
  await shot(`home-${l}-desktop${d}-full`, p, 1280, 800, dark, true); await shot(`home-${l}-mobile${d}-full`, p, 390, 844, dark, true);
}
await shot('home-zh-820', '/', 820, 1000, false, true); await shot('home-en-320', '/en/', 320, 640, false, true); await shot('home-en-900', '/en/', 900, 800, false, true);
await shot('contact-zh', '/contact/#schools', 1280, 800, false); await shot('contact-en-mobile', '/en/contact/#schools', 390, 844, true);
await shot('products-zh', '/products/', 1280, 800, false, true); await shot('unicou-zh', '/unicou/', 1280, 800, false);
// Every link to a page or an anchor of this site must have its target in the build.
const seen = new Set(); let bad = 0;
for (const p of ['/', '/en/', '/products/', '/en/products/', '/contact/', '/en/contact/', '/team/', '/en/team/', '/faq/', '/en/faq/', '/unicou/', '/en/unicou/', '/unibooks/', '/en/unibooks/', '/changelog/', '/en/changelog/', '/brand/', '/en/brand/']) {
  const html = await fetch(BASE + p).then((r) => r.text());
  for (const [, href] of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
    if (!/^[/#]/.test(href) || /^\/(account|about)/.test(href)) continue;
    const url = new URL(href, BASE + p); if (seen.has(url.href)) continue; seen.add(url.href);
    const r = await fetch(url.origin + url.pathname); const body = await r.text();
    if (!r.ok || (url.hash && !body.includes(`id="${url.hash.slice(1)}"`))) { bad++; console.log('BROKEN', p, href); }
  }
}
console.log(`links checked ${seen.size}, broken ${bad}`);
ws.close(); chrome.kill(); server.kill(); process.exit(0);

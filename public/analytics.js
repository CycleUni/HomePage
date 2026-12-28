// Google Analytics 4 (gtag.js), measurement ID G-PYHFPMWCZV. The config lives in this file because the CSP allows no inline
// script; gtag.js itself loads async from /metrics/, Cloudflare's Google tag gateway on this domain (CycleUni/cloudflare-infra), and
// sends its hits there. Not there under `astro dev`, `wrangler dev` and on preview addresses: no statistics from those.
window.dataLayer = window.dataLayer || [];
function gtag() {
  window.dataLayer.push(arguments);
}
gtag('js', new Date());
gtag('config', 'G-PYHFPMWCZV');

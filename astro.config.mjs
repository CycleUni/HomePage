import { defineConfig } from 'astro/config';

// The CycleUni website at https://cycleuni.com/, built to static files and served by a Worker with Static Assets only
// (wrangler.jsonc). Other Workers own parts of the same domain (/account*, /about*, three /.well-known files); their routes are
// more specific than this site's cycleuni.com/*, so they always win.
// - build.format 'directory': /en/ is dist/en/index.html, which Static Assets' "auto-trailing-slash" serves at /en/.
// - The CSP (public/_headers) has no 'unsafe-inline': never inline a script or stylesheet (scripts/verify-dist.mjs checks).
export default defineConfig({
  site: 'https://cycleuni.com',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
  devToolbar: { enabled: false },
});

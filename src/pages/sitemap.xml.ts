// /sitemap.xml, built at build time (robots.txt points to it). One <url> per page and language, each listing both languages
// and x-default (the Chinese page) as alternates, so search engines pair the translations.
import type { APIRoute } from 'astro';
import { HREFLANG, SITE, pages } from '../seo/pages';

export const GET: APIRoute = () => {
  const urls = pages.flatMap((page) => {
    const alternates = [
      `<xhtml:link rel="alternate" hreflang="${HREFLANG['zh-TW']}" href="${SITE}${page['zh-TW']}"/>`,
      `<xhtml:link rel="alternate" hreflang="${HREFLANG.en}" href="${SITE}${page.en}"/>`,
      `<xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${page['zh-TW']}"/>`,
    ].map((line) => `    ${line}`).join('\n');
    return [page['zh-TW'], page.en].map((path) => `  <url>\n    <loc>${SITE}${path}</loc>\n${alternates}\n  </url>`);
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};

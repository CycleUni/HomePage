// Every indexable page of the site, in both languages. The sitemap (src/pages/sitemap.xml.ts) lists exactly these, each with
// its other-language version as an alternate, as the <link rel="alternate" hreflang> tags in src/layouts/Layout.astro do.
// The 404 page is left out (noindex). Add a page here when you add one to src/pages.
export const SITE = 'https://cycleuni.com';

/** hreflang values: plain language-region codes, which every search engine reads (the page's own lang stays zh-Hant-TW). */
export const HREFLANG = { 'zh-TW': 'zh-TW', en: 'en' } as const;

export const pages: { 'zh-TW': string; en: string }[] = [
  { 'zh-TW': '/', en: '/en/' },
  { 'zh-TW': '/unibooks/', en: '/en/unibooks/' },
  { 'zh-TW': '/unicou/', en: '/en/unicou/' },
  { 'zh-TW': '/products/', en: '/en/products/' },
  { 'zh-TW': '/team/', en: '/en/team/' },
  { 'zh-TW': '/contact/', en: '/en/contact/' },
  { 'zh-TW': '/faq/', en: '/en/faq/' },
  { 'zh-TW': '/changelog/', en: '/en/changelog/' },
  { 'zh-TW': '/brand/', en: '/en/brand/' },
];

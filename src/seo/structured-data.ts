// JSON-LD (schema.org) for search engines, rendered by src/layouts/Layout.astro as one <script type="application/ld+json">.
// A data block, not a script: browsers never run it, so the CSP's script-src does not apply, and scripts/verify-dist.mjs
// allows exactly this type. Only facts the pages already state go in here: no ratings, user counts, prices or offers. When a
// product page's wording changes (src/i18n/products.ts), these follow it automatically; the platforms are the one field kept
// by hand, next to the visible list in products.ts.
import type { Lang } from '../i18n/content';
import type { ProductPage } from '../i18n/products';
import { SITE } from './pages';

const ORG_ID = `${SITE}/#organization`;
const WEBSITE_ID = `${SITE}/#website`;

const organization = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'CycleUni',
  alternateName: '易校網',
  url: `${SITE}/`,
  logo: { '@type': 'ImageObject', url: `${SITE}/icon-512.png`, width: 512, height: 512 },
  email: 'support@cycleuni.com',
  sameAs: ['https://github.com/CycleUni'],
};

const website = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE}/`,
  name: 'CycleUni',
  alternateName: '易校網',
  inLanguage: ['zh-TW', 'en'],
  publisher: { '@id': ORG_ID },
};

/** The graph every indexable page carries: the organisation and the website. */
export function siteGraph(): object[] {
  return [organization, website];
}

/** A product page's own nodes: the application itself and the page's place under the home page. */
export function productGraph(lang: Lang, p: ProductPage, pagePath: string, homePath: string, homeName: string): object[] {
  const pageUrl = SITE + pagePath;
  const app = {
    '@type': p.schema.type,
    '@id': `${SITE}/#${p.slug}`,
    name: p.name,
    description: p.description,
    url: p.links[0].href,
    applicationCategory: p.schema.category,
    operatingSystem: p.schema.operatingSystem,
    image: `${SITE}/og/${p.slug}-${lang === 'en' ? 'en' : 'zh'}.png`,
    publisher: { '@id': ORG_ID },
    sameAs: p.links.filter((l) => l.href.startsWith('https://github.com/')).map((l) => l.href),
    mainEntityOfPage: pageUrl,
  };
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: homeName, item: SITE + homePath },
      { '@type': 'ListItem', position: 2, name: p.name, item: pageUrl },
    ],
  };
  return [app, breadcrumb];
}

/** A page about CycleUni itself (products overview, team, contact, questions): the page, what it is about, and its place under the home
 * page. Only its title and description, which the page shows, and for the questions page the same questions and answers. */
export function pageGraph(type: 'CollectionPage' | 'AboutPage' | 'ContactPage' | 'FAQPage', name: string, description: string, pagePath: string, homePath: string, crumb: string, lang: Lang, questions: { q: string; a: string }[] = []): object[] {
  const pageUrl = SITE + pagePath;
  const page = {
    '@type': type,
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name,
    description,
    inLanguage: lang,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    ...(questions.length > 0 && { mainEntity: questions.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }),
  };
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'CycleUni', item: SITE + homePath },
      { '@type': 'ListItem', position: 2, name: crumb, item: pageUrl },
    ],
  };
  return [page, breadcrumb];
}

/** Serialises the nodes for a <script type="application/ld+json">; "<" is escaped so no text can close the element. */
export function toJsonLd(nodes: object[]): string {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c');
}

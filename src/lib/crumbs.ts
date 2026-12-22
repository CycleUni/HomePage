// The steps from the home page to a page, shown at its top (src/components/Breadcrumb.astro) and given to search engines
// (breadcrumbNode in src/seo/structured-data.ts). One list for both, so they always say the same.
import type { Content } from '../i18n/content';

export interface Crumb {
  label: string;
  path: string;
}

/** The home page, then the given pages in order; each path is relative to the language's home page ("products/"). */
export function crumbs(t: Content, ...steps: [label: string, path: string][]): Crumb[] {
  return [{ label: 'CycleUni', path: t.path }, ...steps.map(([label, path]) => ({ label, path: t.path + path }))];
}

// /brand/cycleuni-brand-kit.zip, built at build time from the same files the brand page lists (src/i18n/brand.ts), plus a
// read-me in both languages. The files are read from public/, where Static Assets also serves them one by one.
import type { APIRoute } from 'astro';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { brandGroups, brandText } from '../../i18n/brand';
import { zip } from '../../lib/zip';

export const GET: APIRoute = () => {
  const encoder = new TextEncoder();
  const root = join(process.cwd(), 'public');
  const files = brandGroups.flatMap((group) => group.files).map(({ file }) => ({
    name: 'cycleuni-brand-kit/' + file.replace(/^\/brand\/kit\//, ''),
    data: new Uint8Array(readFileSync(join(root, file))),
  }));
  const readme = [...brandText['zh-TW'].readme, '', '----', '', ...brandText.en.readme, ''].join('\r\n');
  const body = zip([{ name: 'cycleuni-brand-kit/README.txt', data: encoder.encode(readme) }, ...files]);
  return new Response(body, { headers: { 'Content-Type': 'application/zip' } });
};

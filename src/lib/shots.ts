// The address of a product screenshot in src/assets/shots/. The build puts each file at /_astro/<name>.<content hash>.webp,
// which browsers keep for a year (public/_headers): a replaced screenshot gets a new address, so nobody sees the old one.
const files = import.meta.glob<string>('../assets/shots/*.webp', { eager: true, query: '?url', import: 'default' });

export function shotUrl(name: string): string {
  const url = files[`../assets/shots/${name}.webp`];
  if (!url) throw new Error(`No screenshot src/assets/shots/${name}.webp`);
  return url;
}

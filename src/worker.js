// Runs only when a file the page asked for is missing: Static Assets serves every file that exists, and the 404 page for a missing
// page (a navigation), without calling this. public/_headers goes by address, not by status, so without this a missing
// /_astro/ file would be "cache for a year" too. That happens for a minute or two at each deploy, while some of Cloudflare's
// locations have the new pages but not yet the new files: a visitor's browser would keep the broken image or style for a year.
export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    if (response.status !== 404) return response;
    const headers = new Headers(response.headers);
    headers.set('Cache-Control', 'no-store');
    return new Response(response.body, { status: 404, headers });
  },
};

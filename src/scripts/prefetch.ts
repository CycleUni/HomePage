// Load the next page early: when a link to another page of this site is hovered (for a moment), focused or touched, the
// browser fetches that page in the background (<link rel="prefetch">), so the click shows it almost at once.
// - Only this site's own pages: same origin, a path that ends in "/" (or has no file extension), and not the parts of
//   cycleuni.com that other Workers serve (/account, /about, /.well-known) or Cloudflare's own (/cdn-cgi).
// - Nothing when the visitor has asked to save data, on a slow (2G) connection, or where the browser has no prefetch
//   (Safari); each page once.
// - A prefetch only fetches the HTML. Nothing on that page runs, so it sends no analytics hit.
const OTHER_WORKERS = /^\/(account|about|\.well-known|cdn-cgi)(\/|$)/;
const HOVER_MS = 80;

const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
const slow = !!connection && (connection.saveData === true || /(^|-)2g$/.test(connection.effectiveType ?? ""));
const supported = document.createElement("link").relList?.supports?.("prefetch") ?? false;

if (supported && !slow) {
  const done = new Set<string>([location.pathname]);
  let hoverTimer = 0;

  const target = (event: Event): string | null => {
    const link = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
    if (!link || link.hasAttribute("download") || link.target === "_blank") return null;
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin) return null;
    if (OTHER_WORKERS.test(url.pathname)) return null;
    if (!url.pathname.endsWith("/") && /\.[a-z0-9]+$/i.test(url.pathname)) return null;
    return done.has(url.pathname) ? null : url.pathname;
  };

  const prefetch = (path: string) => {
    if (done.has(path)) return;
    done.add(path);
    const hint = document.createElement("link");
    hint.rel = "prefetch";
    hint.href = path;
    document.head.append(hint);
  };

  document.addEventListener("pointerover", (event) => {
    if ((event as PointerEvent).pointerType !== "mouse") return;
    const path = target(event);
    window.clearTimeout(hoverTimer);
    if (path) hoverTimer = window.setTimeout(() => prefetch(path), HOVER_MS);
  });
  document.addEventListener("pointerout", () => window.clearTimeout(hoverTimer));
  document.addEventListener("focusin", (event) => {
    const path = target(event);
    if (path) prefetch(path);
  });
  document.addEventListener(
    "touchstart",
    (event) => {
      const path = target(event);
      if (path) prefetch(path);
    },
    { passive: true },
  );
}

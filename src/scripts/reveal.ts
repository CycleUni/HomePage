// Sections fade in and rise a little as they come into view. Off with "reduce motion" or without IntersectionObserver;
// the CSS hides nothing until this script adds .reveal-on to <html>, so the page never depends on it to show its content.
const motionOk = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
const items = document.querySelectorAll<HTMLElement>(".reveal");

if (motionOk && "IntersectionObserver" in window && items.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -10% 0px" },
  );
  // Whatever is already on screen shows at once (no hide-then-show on load); the rest waits for its turn.
  const fold = window.innerHeight;
  for (const item of items) {
    if (item.getBoundingClientRect().top < fold) item.classList.add("is-visible");
    else observer.observe(item);
  }
  document.documentElement.classList.add("reveal-on");
}

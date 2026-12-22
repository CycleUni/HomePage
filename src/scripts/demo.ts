// Product walk-throughs (src/components/Demo.astro): step through the frames while the walk-through is on screen.
// - Plays only without "reduce motion", only while at least half of it is in view and the tab is showing, and stops after
//   two rounds on the last frame. The pause button stops and restarts it.
// - The steps are buttons: one jumps to the start of its step and pauses, so the visitor can look at it as long as they like.
// - With "reduce motion" the frames still change on the step buttons, without the fade (CSS), and nothing plays by itself.
interface Frame {
  web: number;
  phone: number;
  step: number;
  ms: number;
  tap?: { on: "web" | "phone"; x: number; y: number };
}

const ROUNDS = 2;
const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");

for (const root of document.querySelectorAll<HTMLElement>("[data-demo]")) setUp(root);

function setUp(root: HTMLElement) {
  const frames = JSON.parse(root.dataset.frames ?? "[]") as Frame[];
  if (frames.length === 0) return;
  const screens = {
    web: root.querySelector<HTMLElement>('[data-screens="web"]')!,
    phone: root.querySelector<HTMLElement>('[data-screens="phone"]')!,
  };
  const steps = [...root.querySelectorAll<HTMLButtonElement>(".demo-step")];
  const toggle = root.querySelector<HTMLButtonElement>(".demo-toggle")!;
  const toggleLabel = toggle.querySelector<HTMLElement>(".demo-toggle-label")!;

  let index = 0;
  let rounds = 0;
  let timer = 0;
  let inView = false;
  let userPaused = false;

  function show(i: number) {
    index = i;
    const frame = frames[i];
    for (const kind of ["web", "phone"] as const) {
      const images = screens[kind].querySelectorAll("img");
      images.forEach((img, n) => img.classList.toggle("is-current", n === frame[kind]));
    }
    steps.forEach((button, n) => {
      if (n === frame.step) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
    });
  }

  // The current step's progress line runs for the time left in that step; it starts over only when the step changes.
  let barStep = -1;
  function runBar(force: boolean) {
    const step = frames[index].step;
    if (!force && step === barStep) return;
    barStep = step;
    let ms = 0;
    for (let n = index; n < frames.length && frames[n].step === step; n++) ms += frames[n].ms;
    root.style.setProperty("--step-ms", `${ms}ms`);
    steps.forEach((button) => button.classList.remove("is-running"));
    const button = steps[step];
    if (!button) return;
    void button.offsetWidth; // restart the line
    button.classList.add("is-running");
  }

  // A tap lands on the screen just before the frame it leads to, and its ripple carries on over the change.
  let tapTimer = 0;
  function tap(spot: NonNullable<Frame["tap"]>) {
    const dot = screens[spot.on].querySelector<HTMLElement>(".demo-tap")!;
    dot.classList.remove("is-on");
    dot.style.setProperty("--x", `${spot.x}%`);
    dot.style.setProperty("--y", `${spot.y}%`);
    void dot.offsetWidth; // restart the ripple
    dot.classList.add("is-on");
  }

  function playing() {
    return timer !== 0;
  }

  function schedule() {
    window.clearTimeout(timer);
    window.clearTimeout(tapTimer);
    const ms = frames[index].ms;
    timer = window.setTimeout(next, ms);
    const coming = frames[index + 1]?.tap;
    if (coming) tapTimer = window.setTimeout(() => tap(coming), Math.max(0, ms - 450));
    root.classList.add("is-playing");
  }

  function next() {
    timer = 0;
    if (index === frames.length - 1) {
      rounds += 1;
      if (rounds >= ROUNDS) {
        stop();
        return;
      }
      show(0);
    } else {
      show(index + 1);
    }
    schedule();
    runBar(false);
  }

  function stop() {
    window.clearTimeout(timer);
    window.clearTimeout(tapTimer);
    timer = 0;
    root.classList.remove("is-playing");
    steps.forEach((button) => button.classList.remove("is-running"));
    barStep = -1;
    sync();
  }

  function start() {
    if (playing() || userPaused || !inView || document.hidden || !motion.matches) return;
    if (rounds >= ROUNDS) return;
    schedule();
    runBar(true);
    sync();
  }

  function sync() {
    const label = playing() ? root.dataset.pause! : root.dataset.play!;
    toggleLabel.textContent = label;
    toggle.classList.toggle("is-paused", !playing());
    toggle.hidden = !motion.matches;
  }

  toggle.addEventListener("click", () => {
    if (playing()) {
      userPaused = true;
      stop();
    } else {
      userPaused = false;
      if (rounds >= ROUNDS) {
        rounds = 0;
        show(0);
      }
      start();
    }
  });

  steps.forEach((button, n) => {
    button.addEventListener("click", () => {
      userPaused = true;
      stop();
      show(frames.findIndex((f) => f.step === n));
    });
  });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
        if (inView) start();
        else if (playing()) stop();
      },
      { threshold: 0.5 },
    ).observe(root);
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (playing()) stop();
    } else start();
  });
  motion.addEventListener("change", () => {
    if (!motion.matches) stop();
    else start();
    sync();
  });

  root.classList.add("is-ready");
  show(0);
  sync();
}

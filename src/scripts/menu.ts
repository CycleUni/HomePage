// The header's menu on narrow screens: a disclosure button (aria-expanded) that shows the section links under the header.
// On wide screens the button is hidden by CSS and the links sit in the header, so nothing here runs a visible change there.
// - Opening leaves focus on the button. The button sits before the wordmark (it is drawn at the left of the header), so while
//   the menu is open Tab from the button goes straight to the first link and Shift+Tab from the first link comes back.
// - Escape closes and puts focus back on the button; so does choosing a link (the page jumps to that section).
// - A tap outside the header, focus leaving the menu, or the screen growing past the breakpoint closes it.
// Without JavaScript the button stays hidden (the hidden attribute) and the section links are in the footer.
const button = document.getElementById("menu-button");
const menu = document.getElementById("site-menu");
const header = button?.closest("header");

if (button && menu && header) {
  const narrow = window.matchMedia("(max-width: 720px)");
  const isOpen = () => button.getAttribute("aria-expanded") === "true";
  const setOpen = (open: boolean) => {
    button.setAttribute("aria-expanded", open ? "true" : "false");
    menu.classList.toggle("is-open", open);
  };

  button.hidden = false;
  button.addEventListener("click", () => setOpen(!isOpen()));

  button.addEventListener("keydown", (event) => {
    if (event.key !== "Tab" || event.shiftKey || !isOpen()) return;
    const first = menu.querySelector<HTMLAnchorElement>("a");
    if (!first) return;
    event.preventDefault();
    first.focus();
  });
  menu.addEventListener("keydown", (event) => {
    if (event.key !== "Tab" || !event.shiftKey) return;
    if (event.target !== menu.querySelector("a")) return;
    event.preventDefault();
    button.focus();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !isOpen()) return;
    const inside = menu.contains(document.activeElement) || document.activeElement === button;
    setOpen(false);
    if (inside) button.focus();
  });
  menu.addEventListener("click", (event) => {
    if ((event.target as Element).closest("a")) setOpen(false);
  });
  document.addEventListener("pointerdown", (event) => {
    if (isOpen() && !header.contains(event.target as Node)) setOpen(false);
  });
  header.addEventListener("focusout", (event) => {
    const next = event.relatedTarget as Node | null;
    if (isOpen() && next && !menu.contains(next) && next !== button) setOpen(false);
  });
  narrow.addEventListener("change", () => {
    if (!narrow.matches) setOpen(false);
  });
}

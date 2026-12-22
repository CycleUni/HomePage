// "Copy" buttons beside email addresses (the contact page): copy the address and say so on the button for a moment.
// The buttons stay hidden without JavaScript or where the browser can't write to the clipboard; the address is a link
// either way. A polite live region beside each button announces the copy to screen readers.
const buttons = document.querySelectorAll<HTMLButtonElement>("button[data-copy]");

if (navigator.clipboard && window.isSecureContext) {
  for (const button of buttons) {
    const label = button.querySelector<HTMLElement>(".copy-label")!;
    const status = button.parentElement?.querySelector<HTMLElement>(".copy-status");
    const idle = label.textContent ?? "";
    let timer = 0;
    button.hidden = false;
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy!);
      } catch {
        return;
      }
      label.textContent = button.dataset.done!;
      button.classList.add("is-done");
      if (status) status.textContent = button.dataset.done!;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        label.textContent = idle;
        button.classList.remove("is-done");
        if (status) status.textContent = "";
      }, 2000);
    });
  }
}

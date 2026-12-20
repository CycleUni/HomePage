// The light/dark switch. Loaded as a blocking script in <head> (an external file: the CSP allows no inline script), so the
// saved choice is on <html> before the first paint and the page never flashes the other theme.
// - No saved choice: the page follows the system (no data-theme; tokens.css uses light-dark() with color-scheme: light dark).
// - After a click: data-theme="light" or "dark" on <html>, remembered in localStorage under "theme".
// Without JavaScript the button stays hidden and the page simply follows the system.
(function () {
  var root = document.documentElement;
  var KEY = 'theme';
  var dark = window.matchMedia('(prefers-color-scheme: dark)');

  function saved() {
    try {
      var value = localStorage.getItem(KEY);
      return value === 'light' || value === 'dark' ? value : null;
    } catch (e) {
      return null;
    }
  }
  function effective() {
    return saved() || (dark.matches ? 'dark' : 'light');
  }
  function apply(theme) {
    if (theme) root.setAttribute('data-theme', theme);
    else root.removeAttribute('data-theme');
  }

  apply(saved());

  document.addEventListener('DOMContentLoaded', function () {
    var button = document.getElementById('theme-switch');
    if (!button) return;
    function sync() {
      button.setAttribute('aria-pressed', effective() === 'dark' ? 'true' : 'false');
    }
    button.hidden = false;
    sync();
    button.addEventListener('click', function () {
      var next = effective() === 'dark' ? 'light' : 'dark';
      // Picking what the system already shows clears the choice, so the page goes back to following the system.
      var systemTheme = dark.matches ? 'dark' : 'light';
      try {
        if (next === systemTheme) localStorage.removeItem(KEY);
        else localStorage.setItem(KEY, next);
      } catch (e) {}
      apply(next === systemTheme ? null : next);
      sync();
    });
    dark.addEventListener('change', sync);
  });
})();

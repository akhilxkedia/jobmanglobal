// Inlined at the very top of <head> by scripts/build.mjs.
// Applies the saved theme BEFORE first paint, so there is no flash of the
// wrong theme. Choice: "light" | "dark" | "system" (default).
(function () {
  var root = document.documentElement, choice = 'system';
  try { choice = localStorage.getItem('jg-theme') || 'system'; } catch (e) {}
  var dark = choice === 'dark' ||
    (choice === 'system' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
  root.setAttribute('data-theme', dark ? 'dark' : 'light');
  root.setAttribute('data-theme-choice', choice);
})();

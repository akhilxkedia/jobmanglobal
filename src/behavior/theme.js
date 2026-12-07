// Header settings menu: theme selection (Light / Dark / System).
// Inlined before </body> on every page by scripts/build.mjs.
(function () {
  var root = document.documentElement;
  var toggle = document.querySelector('.settings-toggle');
  var panel = document.getElementById('site-settings-panel');
  if (!toggle || !panel) return;
  var options = Array.prototype.slice.call(panel.querySelectorAll('[data-theme-choice]'));
  var media = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;

  function stored() {
    try { return localStorage.getItem('jg-theme') || 'system'; } catch (e) { return 'system'; }
  }

  function apply(choice, animate) {
    var dark = choice === 'dark' || (choice === 'system' && media && media.matches);
    if (animate) {
      root.classList.add('theme-anim');
      setTimeout(function () { root.classList.remove('theme-anim'); }, 350);
    }
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    root.setAttribute('data-theme-choice', choice);
    options.forEach(function (btn) {
      var on = btn.getAttribute('data-theme-choice') === choice;
      btn.setAttribute('aria-checked', String(on));
      btn.tabIndex = on ? 0 : -1;
    });
  }

  function choose(choice) {
    try { localStorage.setItem('jg-theme', choice); } catch (e) {}
    apply(choice, true);
  }

  function open() {
    panel.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    var current = panel.querySelector('[aria-checked="true"]') || options[0];
    current.focus();
  }
  function close(returnFocus) {
    if (panel.hidden) return;
    panel.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    if (returnFocus) toggle.focus();
  }

  toggle.addEventListener('click', function (e) {
    e.stopPropagation();
    panel.hidden ? open() : close(false);
  });

  options.forEach(function (btn, i) {
    btn.addEventListener('click', function () { choose(btn.getAttribute('data-theme-choice')); });
    // Radio-group keyboard pattern: arrows move + select.
    btn.addEventListener('keydown', function (e) {
      var step = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1
               : (e.key === 'ArrowLeft' || e.key === 'ArrowUp') ? -1 : 0;
      if (!step) return;
      e.preventDefault();
      var next = options[(i + step + options.length) % options.length];
      choose(next.getAttribute('data-theme-choice'));
      next.focus();
    });
  });

  document.addEventListener('click', function (e) {
    if (!panel.hidden && !panel.contains(e.target) && e.target !== toggle) close(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close(true);
  });

  // While on "System", follow live OS changes.
  if (media) {
    var onChange = function () { if (stored() === 'system') apply('system', true); };
    media.addEventListener ? media.addEventListener('change', onChange) : media.addListener(onChange);
  }

  // Keep tabs in sync.
  window.addEventListener('storage', function (e) { if (e.key === 'jg-theme') apply(stored(), true); });

  apply(stored(), false);
})();

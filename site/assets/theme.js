// Apply the saved theme before the first paint on every page.
(() => {
  const root = document.documentElement;
  let dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  try {
    const saved = localStorage.getItem('theme');
    if (saved) dark = saved === 'dark';
  } catch { /* Use the system preference when storage is disabled. */ }
  root.classList.toggle('dark', dark);

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('theme');
    if (!toggle) return;
    const sun = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>';
    const moon = '<path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z"/>';
    function update() {
      root.classList.toggle('dark', dark);
      toggle.setAttribute('aria-label', dark ? 'Use light mode' : 'Use dark mode');
      toggle.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${dark ? sun : moon}</svg>`;
    }
    update();
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      dark = !dark;
      update();
      try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {}
    });
  });
})();

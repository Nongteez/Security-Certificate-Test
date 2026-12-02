/**
 * Early bootstrap script loaded synchronously in <head> (CSP-compliant, zero inline JS).
 * 1. Applies persisted theme before first paint to prevent dark/light flicker.
 * 2. Activates deferred non-critical stylesheets marked with [data-async-css] without inline onload handlers.
 */
(function bootstrapEarlyShell() {
  try {
    const savedTheme = localStorage.getItem('sec_cert_test_theme');
    document.documentElement.setAttribute('data-theme', savedTheme === 'light' ? 'light' : 'dark');
  } catch {
    document.documentElement.setAttribute('data-theme', 'dark');
  }

  function activateAsyncStylesheets() {
    const links = document.querySelectorAll('link[data-async-css]');
    for (const link of links) {
      if (link.media === 'all') continue;
      if (link.sheet) {
        link.media = 'all';
      } else {
        link.addEventListener('load', () => {
          link.media = 'all';
        }, { once: true });
        setTimeout(() => {
          if (link.media !== 'all') link.media = 'all';
        }, 1500);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', activateAsyncStylesheets, { once: true });
  } else {
    activateAsyncStylesheets();
  }
})();

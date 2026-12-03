/* ═══════════════════════════════════════════════════════
   AQUA ENTERPRISE — Navigation Behavior (Optimized)
   ═══════════════════════════════════════════════════════ */

(function () {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  const routeLoader = document.getElementById('route-loader');
  const transitionTargets = new Set(['', 'index.html', 'projects.html']);
  function routeName(href) {
    try { return new URL(href, window.location.href).pathname.split('/').pop(); } catch (_) { return ''; }
  }

  // Scroll-triggered background with rAF throttle
  let navTicking = false;
  let lastScrolled = false;

  function handleNavScroll() {
    const scrolled = window.scrollY > 80;
    // Only touch the DOM if the state actually changed
    if (scrolled !== lastScrolled) {
      if (scrolled) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
      lastScrolled = scrolled;
    }
    navTicking = false;
  }

  window.addEventListener('scroll', () => {
    if (!navTicking) {
      requestAnimationFrame(handleNavScroll);
      navTicking = true;
    }
  }, { passive: true });

  handleNavScroll(); // run on page load

  // Mobile hamburger menu
  const hamburger = document.querySelector('.nav__hamburger');
  const mobileOverlay = document.querySelector('.nav__mobile-overlay');

  if (hamburger && mobileOverlay) {
    hamburger.setAttribute('aria-expanded', 'false');
    mobileOverlay.inert = true;
    function syncMenu() {
      const open = mobileOverlay.classList.contains('open');
      hamburger.setAttribute('aria-expanded', String(open));
      mobileOverlay.inert = !open;
    }
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileOverlay.classList.toggle('open');
      document.body.style.overflow = mobileOverlay.classList.contains('open') ? 'hidden' : '';
      syncMenu();
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && mobileOverlay.classList.contains('open')) { hamburger.click(); hamburger.focus(); }
    });
    window.matchMedia('(min-width: 769px)').addEventListener('change', e => {
      if (e.matches && mobileOverlay.classList.contains('open')) hamburger.click();
    });

    // Close on mobile link click — use event delegation
    mobileOverlay.addEventListener('click', (e) => {
      if (e.target.classList.contains('nav__mobile-link')) {
        hamburger.classList.remove('open');
        mobileOverlay.classList.remove('open');
        document.body.style.overflow = '';
        syncMenu();
      }
    });
  }

  // Keep the loader limited to Home, Projects and the shared logo link.
  if (routeLoader) {
    // Show the branded loader on initial entry while critical media begins
    // loading behind it. Keep a short minimum display so it feels intentional.
    const loaderStarted = performance.now();
    routeLoader.classList.add('is-visible');
    routeLoader.setAttribute('aria-hidden', 'false');
    const dismissInitialLoader = () => {
      const remaining = Math.max(0, 1100 - (performance.now() - loaderStarted));
      window.setTimeout(() => {
        routeLoader.classList.remove('is-visible');
        routeLoader.setAttribute('aria-hidden', 'true');
      }, remaining);
    };
    if (document.readyState === 'complete') dismissInitialLoader();
    else window.addEventListener('load', dismissInitialLoader, { once: true });
    window.setTimeout(dismissInitialLoader, 2200);

    document.addEventListener('click', event => {
      const link = event.target.closest('a[href]');
      if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const name = routeName(link.getAttribute('href'));
      const current = window.location.pathname.split('/').pop() || 'index.html';
      const isLogo = link.classList.contains('nav__logo');
      if ((!isLogo && !transitionTargets.has(name)) || (name === current && !isLogo) || link.target === '_blank') return;
      event.preventDefault();
      routeLoader.classList.add('is-visible');
      routeLoader.setAttribute('aria-hidden', 'false');
      window.setTimeout(() => { window.location.href = link.href; }, 2000);
    });
  }

})();

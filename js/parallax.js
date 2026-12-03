/* ═══════════════════════════════════════════════════════
   AQUA ENTERPRISE — Parallax Effect (Optimized)
   ═══════════════════════════════════════════════════════ */

(function () {
  // Skip parallax on mobile — it's expensive and barely visible
  if (window.matchMedia('(max-width: 768px), (prefers-reduced-motion: reduce)').matches) return;

  const heroImg = document.querySelector('.hero__bg img, .page-hero__bg img');
  if (!heroImg) return;

  // Promote to GPU layer once
  heroImg.style.willChange = 'transform';
  heroImg.style.backfaceVisibility = 'hidden';

  let ticking = false;

  function updateParallax() {
    heroImg.style.transform = `translate3d(0, ${window.scrollY * 0.4}px, 0)`;
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }, { passive: true });
})();

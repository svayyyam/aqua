/* ═══════════════════════════════════════════════════════
   AQUA ENTERPRISE — Custom Cursor (Optimized)
   ═══════════════════════════════════════════════════════ */

(function () {
  // Skip on touch devices
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

  // Use event delegation instead of attaching listeners to every element
  // This eliminates the need for MutationObserver entirely
  const interactiveSelectors = 'a, button, .s3d__btn, .nav__link, .nav__cta, .btn-primary, .btn-outline, .btn-ghost, .nav__hamburger, .service-detail__image-wrap, .service-area__pill, .interest-pill';

  document.body.addEventListener('mouseover', function(e) {
    if (e.target.closest(interactiveSelectors)) {
      document.body.classList.add('cursor-hover');
    }
  });

  document.body.addEventListener('mouseout', function(e) {
    if (e.target.closest(interactiveSelectors)) {
      document.body.classList.remove('cursor-hover');
    }
  });
})();

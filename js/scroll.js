/* ═══════════════════════════════════════════════════════
   AQUA ENTERPRISE — Scroll Reveal Animations
   ═══════════════════════════════════════════════════════ */

(function () {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!revealElements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
})();

// ── Service Detail Video Loop ──
(function() {
  const video = document.getElementById('service-loop-video');
  if (!video) return;

  const sources = [
    'assets/compressed/high-pressure-pt-2.mp4',
    'assets/compressed/waterproofing.mp4',
    'assets/compressed/high-pressure-washing-water.mp4'
  ];
  let current = 0;

  function playNext() {
    video.src = sources[current];
    video.muted = true; // Extra safety for Safari
    video.load();
    
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Auto-play might be blocked, wait for user interaction
        const playOnInteraction = () => {
          video.play();
          document.removeEventListener('click', playOnInteraction);
          document.removeEventListener('touchstart', playOnInteraction);
        };
        document.addEventListener('click', playOnInteraction);
        document.addEventListener('touchstart', playOnInteraction, { passive: true });
      });
    }
    current = (current + 1) % sources.length;
  }

  video.addEventListener('ended', playNext);
  playNext();
})();

// ── Homepage installation sequence ──
// Wash the surface, apply the waterproofing membrane, then install the tiles.
(function() {
  const video = document.querySelector('[data-installation-sequence]');
  if (!video) return;

  const sources = [
    'assets/compressed/process-surface-prep.mp4',
    'assets/compressed/high-pressure-washing-water.mp4',
    'assets/compressed/waterproofing.mp4',
    'assets/compressed/tile-installation.mp4'
  ];
  let current = 0;
  video.muted = true;
  video.defaultMuted = true;
  video.volume = 0;
  video.playsInline = true;
  video.loop = false;

  const playNext = () => {
    video.src = sources[current];
    video.muted = true;
    video.defaultMuted = true;
    video.volume = 0;
    video.load();
    video.play().catch(() => {});
    current = (current + 1) % sources.length;
  };
  video.addEventListener('ended', playNext);
  video.addEventListener('canplay', () => video.play().catch(() => {}), { once: true });
  playNext();
})();

// Keep the installation walkthrough playing continuously on supported
// browsers. Muted inline playback is allowed on mobile Safari/Chrome.
(function() {
  const videos = [...document.querySelectorAll('video')].filter(video =>
    [...video.querySelectorAll('source')].some(source => source.src.includes('tile-installation.mp4'))
    || video.currentSrc.includes('tile-installation.mp4')
  );
  videos.forEach(video => {
    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.playsInline = true;
    const start = () => video.play().catch(() => {});
    video.addEventListener('canplay', start, { once: true });
    start();
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && video.paused) start();
    });
  });
})();

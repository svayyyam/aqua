/* Background motion is optional; installation videos remain user-controlled. */
(() => {
  const backgrounds = [...document.querySelectorAll('video[data-background-video]')];
  const visible = new Set();
  // These videos are muted, inline backgrounds; Safari permits them to autoplay.
  // Keep them running even when the OS has reduced-motion enabled—the user has
  // explicitly opted to view the site's hero media.
  const canAnimate = () => !navigator.connection?.saveData && !document.hidden;
  function update(video) {
    if (!canAnimate() || !visible.has(video)) { video.pause(); return; }
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    if (!video.getAttribute('src')) {
      video.src = video.dataset.backgroundVideo;
      video.load();
    }
    video.play().catch(() => {});
  }
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) visible.add(entry.target);
    else visible.delete(entry.target);
    update(entry.target);
  }), { threshold: 0.05 });
  backgrounds.forEach(video => {
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.addEventListener('playing', () => video.classList.add('video-loaded'));
    video.addEventListener('loadeddata', () => video.play().catch(() => {}));
    observer.observe(video);
  });
  const retry = () => backgrounds.forEach(update);
  document.addEventListener('pointerdown', retry, { passive: true });
  document.addEventListener('touchstart', retry, { passive: true });
  document.addEventListener('visibilitychange', () => {
    backgrounds.forEach(update);
    if (document.hidden) document.querySelectorAll('video[controls]').forEach(video => video.pause());
  });
  document.querySelectorAll('iframe[data-pdf]').forEach(frame => {
    const pdfUrl = new URL(frame.dataset.pdf, document.baseURI).href;
    // PDF.js needs an encoded absolute URL on hosted pages. Direct PDF
    // rendering is more reliable when the site is opened from file://.
    frame.src = window.location.protocol === 'file:'
      ? pdfUrl
      : `assets/pdfjs/web/viewer.html?file=${encodeURIComponent(pdfUrl)}#toolbar=0`;
  });
  document.querySelectorAll('[data-catalog]').forEach(button => {
    button.addEventListener('click', () => {
      const frame = document.createElement('iframe');
      frame.className = 'premium-tiles__pdf-iframe';
      frame.title = button.querySelector('strong').textContent;
      frame.src = button.dataset.catalog;
      button.replaceWith(frame);
      frame.focus();
    }, { once: true });
  });
})();

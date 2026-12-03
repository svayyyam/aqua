/* Background motion is optional; installation videos remain user-controlled. */
(() => {
  const motion = window.matchMedia('(min-width: 769px) and (prefers-reduced-motion: no-preference)');
  const backgrounds = [...document.querySelectorAll('video[data-background-video]')];
  const visible = new Set();
  const canAnimate = () => motion.matches && !navigator.connection?.saveData && !document.hidden;
  function update(video) {
    if (!canAnimate() || !visible.has(video)) { video.pause(); return; }
    if (!video.getAttribute('src')) video.src = video.dataset.backgroundVideo;
    video.play().catch(() => {});
  }
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) visible.add(entry.target);
    else visible.delete(entry.target);
    update(entry.target);
  }), { threshold: 0.05 });
  backgrounds.forEach(video => {
    video.addEventListener('playing', () => video.classList.add('video-loaded'));
    observer.observe(video);
  });
  motion.addEventListener('change', () => backgrounds.forEach(update));
  document.addEventListener('visibilitychange', () => {
    backgrounds.forEach(update);
    if (document.hidden) document.querySelectorAll('video[controls]').forEach(video => video.pause());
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

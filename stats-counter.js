(() => {
  const main = document.querySelector('#main');
  if (!main || !('IntersectionObserver' in window)) return;
  let observer, animation;
  const prepare = () => {
    if (observer) observer.disconnect();
    if (animation) cancelAnimationFrame(animation);
    const panel = main.querySelector('.stats-panel');
    if (!panel) return;
    const counters = panel.querySelectorAll('[data-count]');
    const render = progress => counters.forEach(counter => {
      const suffix = counter.dataset.suffix || '+';
      counter.textContent = Math.round(Number(counter.dataset.count) * progress) + suffix;
    });
    let visible = false;
    observer = new IntersectionObserver(entries => {
      const entry = entries[0];
      const nowVisible = entry.isIntersecting && entry.intersectionRatio >= .25;
      if (nowVisible === visible) return;
      visible = nowVisible;
      if (animation) cancelAnimationFrame(animation);
      if (!visible || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        render(1);
        return;
      }
      const start = performance.now(), duration = 2600;
      const frame = now => {
        const progress = Math.min((now - start) / duration, 1);
        render(1 - Math.pow(1 - progress, 3));
        if (progress < 1 && panel.isConnected && visible) animation = requestAnimationFrame(frame);
        else animation = null;
      };
      animation = requestAnimationFrame(frame);
    }, { threshold: [0, .25] });
    observer.observe(panel);
  };
  prepare();
  if ('MutationObserver' in window) new MutationObserver(prepare).observe(main, { childList: true });
})();

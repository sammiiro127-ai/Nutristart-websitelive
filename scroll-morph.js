const main = document.querySelector('#main');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let observer;
function setupContainerMotion() {
  if (observer) observer.disconnect();
  if (!main || reduceMotion.matches || !('IntersectionObserver' in window)) return;
  observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) {
        target.classList.add('morph-visible');
        observer.unobserve(target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -20px 0px' });
  main.querySelectorAll('.mission-panel, .vision-panel, .story-intro, .pioneer-showcase, .feed-copy, .journey-photo, .journey-side, .about-story, .about-purpose, .about-role-card').forEach((element) => {
    element.classList.add('morph-ready');
    observer.observe(element);
  });
}
setupContainerMotion();
if (main && 'MutationObserver' in window) new MutationObserver(setupContainerMotion).observe(main, { childList: true });
if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', () => {
  main?.querySelectorAll('.morph-ready').forEach((element) => element.classList.remove('morph-ready', 'morph-visible'));
  setupContainerMotion();
});

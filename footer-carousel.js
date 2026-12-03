const carousel = document.querySelector('.closing-carousel');
for (const [selector, direction] of [['.closing-prev', -1], ['.closing-next', 1]]) {
  const button = document.querySelector(selector);
  if (carousel && button) button.addEventListener('click', () => {
    const max = carousel.scrollWidth - carousel.clientWidth;
    const atEnd = direction > 0 && carousel.scrollLeft >= max - 2;
    const atStart = direction < 0 && carousel.scrollLeft <= 2;
    const left = atEnd ? 0 : atStart ? max : carousel.scrollLeft + direction * carousel.clientWidth;
    carousel.scrollTo({ left, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
}

(() => {
  const button = document.querySelector('.whatsapp-float');
  if (!button || !window.PointerEvent) return;
  let start = null, moved = false;
  const clamp = (value, min, max) => Math.max(min, Math.min(value, max));
  button.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    const rect = button.getBoundingClientRect();
    start = { x: e.clientX, y: e.clientY, left: rect.left, top: rect.top };
    moved = false;
    button.setPointerCapture(e.pointerId);
  });
  button.addEventListener('pointermove', e => {
    if (!start) return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    if (!moved && Math.hypot(dx, dy) < 8) return;
    moved = true;
    button.style.left = clamp(start.left + dx, 8, window.innerWidth - button.offsetWidth - 8) + 'px';
    button.style.top = clamp(start.top + dy, 8, window.innerHeight - button.offsetHeight - 8) + 'px';
    button.style.right = 'auto'; button.style.bottom = 'auto';
  });
  button.addEventListener('pointerup', () => { start = null; });
  button.addEventListener('pointercancel', () => { start = null; });
  button.addEventListener('click', e => { if (moved) { e.preventDefault(); moved = false; } });
  window.addEventListener('resize', () => {
    if (!button.style.left) return;
    button.style.left = clamp(parseFloat(button.style.left), 8, window.innerWidth - button.offsetWidth - 8) + 'px';
    button.style.top = clamp(parseFloat(button.style.top), 8, window.innerHeight - button.offsetHeight - 8) + 'px';
  });
})();

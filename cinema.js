(() => {
  const video = document.querySelector('#chra-film');
  const buttons = document.querySelectorAll('[data-film]');
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData) {
    video.play().catch(() => {});
  }
  for (const button of buttons) {
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') !== 'true') {
        const file = 'media/chra-' + button.dataset.film;
        const label = button.getAttribute('aria-label');
        video.poster = file + '.jpg';
        video.src = file + '.mp4';
        video.setAttribute('aria-label', label);
        document.querySelector('#film-caption').textContent = label;
        for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
      }
      video.play().catch(() => {});
    });
  }
})();

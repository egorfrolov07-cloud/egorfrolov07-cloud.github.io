{
  const stage = select('.season-stage');
  const slides = [...stage.querySelectorAll('.winter-shot')];
  const counter = select('#season-page');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const displayNumber = numeral => String(numeral).padStart(2, '0');
  let current = -1;
  let inView = false;
  let frame = 0;
  let drag = null;

  function syncVideo() {
    const video = slides[current]?.querySelector('video');
    if (!video) return;
    if (motion.matches || document.hidden || !inView) {
      video.pause();
      if (motion.matches) video.removeAttribute('data-ready');
    } else if (video.paused && !video.ended) {
      video.play().catch(() => {});
    }
  }

  function activate(index) {
    if (index === current) return;
    const previous = slides[current];
    if (previous) {
      previous.removeAttribute('data-current');
      previous.removeAttribute('data-live');
      previous.inert = true;
      const video = previous.querySelector('video');
      if (video) {
        video.pause();
        video.currentTime = 0;
      }
    }
    const slide = slides[index];
    current = index;
    slide.inert = false;
    slide.setAttribute('data-current', '');
    slide.setAttribute('data-live', '');
    counter.textContent = displayNumber(index + 1) + ' / ' + displayNumber(slides.length);
    syncVideo();
  }

  function go(index, behavior = motion.matches ? 'instant' : 'smooth') {
    const target = Math.min(slides.length - 1, Math.max(0, index));
    stage.scrollTo({ left: target * stage.clientWidth, behavior });
    if (behavior === 'instant') activate(target);
  }

  stage.addEventListener('scroll', () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (!drag) activate(Math.min(slides.length - 1, Math.max(0, Math.round(stage.scrollLeft / stage.clientWidth))));
    });
  }, { passive: true });
  stage.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    go(current + (event.key === 'ArrowLeft' ? -1 : 1));
  });

  // На телефоне работает нативный горизонтальный свайп. Мышью кадр можно перетащить.
  stage.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0 || event.target.closest('a')) return;
    event.preventDefault();
    drag = { start: event.clientX, left: stage.scrollLeft, slide: current };
    stage.setPointerCapture(event.pointerId);
    stage.classList.add('is-dragging');
  });
  stage.addEventListener('pointermove', event => {
    if (!drag) return;
    stage.scrollLeft = drag.left + drag.start - event.clientX;
  });
  function endDrag(event) {
    if (!drag) return;
    const distance = drag.start - event.clientX;
    const step = event.type === 'pointerup' && Math.abs(distance) > 40 ? Math.sign(distance) : 0;
    const target = drag.slide + step;
    drag = null;
    stage.classList.remove('is-dragging');
    go(target);
  }
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);

  const spray = stage.querySelector('.winter-droplets');
  for (let index = 0; index < 36; index++) {
    const grain = node('i', '');
    const distance = 55 + (index * 17) % 147;
    grain.style.setProperty('--x', `clamp(24px, ${distance / 12}vw, ${distance}px)`);
    grain.style.setProperty('--y', `clamp(-105px, ${((index * 19) % 127 - 105) / 10}vw, 22px)`);
    grain.style.setProperty('--size', `${1 + (index % 4) * .55}px`);
    grain.style.setProperty('--entry', `${.86 + (index % 9) * .037}s`);
    spray.append(grain);
  }

  for (const slide of slides) {
    slide.removeAttribute('data-current');
    slide.inert = true;
    const item = products.find(product => product.id === slide.dataset.product);
    const link = slide.querySelector('.film-info a');
    if (item) link.setAttribute('aria-label', 'Об аромате ' + item.name);
    const video = slide.querySelector('video');
    if (video) {
      video.addEventListener('playing', () => {
        if (slide === slides[current] && !motion.matches) video.setAttribute('data-ready', '');
      });
      video.addEventListener('error', () => video.removeAttribute('data-ready'));
    }
  }
  document.addEventListener('visibilitychange', syncVideo);
  motion.addEventListener('change', syncVideo);
  new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= .42;
    syncVideo();
  }, { threshold: .42 }).observe(stage);
  go(Math.max(0, slides.findIndex(slide => slide.dataset.product === pageParams.get('pick'))), 'instant');
  new ResizeObserver(() => go(current, 'instant')).observe(stage);
}

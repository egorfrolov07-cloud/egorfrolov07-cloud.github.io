{
  const stage = select('.season-stage');
  const slides = [...stage.querySelectorAll('.winter-shot')];
  const artboard = select('.season-art');
  const artwork = slides.map(slide => artboard.querySelector(`[data-shot="${slide.dataset.shot}"]`));
  const videos = artwork.map(art => art.querySelector('video'));
  const counter = select('#season-page');
  const playback = select('.film-motion');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const displayNumber = numeral => String(numeral).padStart(2, '0');
  let current = -1;
  let inView = false;
  let frame = 0;
  let drag = null;
  let playbackPaused = false;

  function updatePlayback() {
    const video = videos[current];
    const paused = !video || video.paused || video.ended;
    playback.hidden = !video || Boolean(video.error) || motion.matches || !inView;
    playback.toggleAttribute('data-paused', paused);
    playback.setAttribute('aria-label', paused ? 'Воспроизвести ролик' : 'Поставить ролик на паузу');
  }

  function syncVideo() {
    const video = videos[current];
    if (!video) {
      updatePlayback();
      return;
    }
    if (motion.matches || document.hidden || !inView || playbackPaused) {
      video.pause();
      if (motion.matches) video.removeAttribute('data-ready');
    } else if (video.paused && !video.ended) {
      video.play().catch(() => {});
    }
    updatePlayback();
  }

  function activate(index) {
    if (index === current) return;
    const previous = slides[current];
    if (previous) {
      previous.removeAttribute('data-current');
      previous.removeAttribute('data-intro');
      previous.inert = true;
      videos[current]?.pause();
    }
    const slide = slides[index];
    current = index;
    slide.inert = false;
    slide.setAttribute('data-current', '');
    artwork[index].setAttribute('data-live', '');
    counter.textContent = displayNumber(index + 1) + ' / ' + displayNumber(slides.length);
    syncVideo();
  }

  // Слайды с текстом листаются нативно, а флаконы смешиваются на одном неподвижном фоне.
  function paint() {
    const width = stage.clientWidth;
    const position = Math.min(slides.length - 1, Math.max(0, stage.scrollLeft / width));
    const closest = Math.round(position);
    const resting = motion.matches || Math.abs(position - closest) * width <= 1;
    const lower = resting ? closest : Math.floor(position);
    const mix = resting ? 0 : position - lower;
    const eased = mix * mix * (3 - 2 * mix);

    for (const [index, art] of artwork.entries()) {
      const visible = index === lower || (mix > 0 && index === lower + 1);
      if (!visible && art.hasAttribute('data-visible')) {
        art.removeAttribute('data-live');
        const video = videos[index];
        if (video?.currentTime > 0) video.currentTime = 0;
      }
      art.toggleAttribute('data-visible', visible);
      art.style.setProperty('--art-opacity', index === lower ? 1 : eased);
      const caption = Math.max(0, 1 - Math.abs(index - position));
      slides[index].style.setProperty('--caption-opacity', resting ? 1 : caption ** 1.65);
    }
    artboard.style.setProperty('--light-opacity', 4 * mix * (1 - mix));
    artboard.style.setProperty('--light-offset', (mix - .5) * 55 + '%');
    activate(closest);
  }

  function go(index, behavior = motion.matches ? 'instant' : 'smooth') {
    const target = Math.min(slides.length - 1, Math.max(0, index));
    stage.scrollTo({ left: target * stage.clientWidth, behavior });
    if (behavior === 'instant') paint();
  }

  stage.addEventListener('scroll', () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      paint();
    });
  }, { passive: true });
  stage.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    stage.focus({ preventScroll: true });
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

  const spray = artboard.querySelector('.winter-droplets');
  for (let index = 0; index < 36; index++) {
    const grain = node('i', '');
    const distance = 55 + (index * 17) % 147;
    grain.style.setProperty('--x', `clamp(24px, ${distance / 12}vw, ${distance}px)`);
    grain.style.setProperty('--y', `clamp(-105px, ${((index * 19) % 127 - 105) / 10}vw, 22px)`);
    grain.style.setProperty('--size', `${1 + (index % 4) * .55}px`);
    grain.style.setProperty('--entry', `${.86 + (index % 9) * .037}s`);
    spray.append(grain);
  }

  for (const [index, slide] of slides.entries()) {
    slide.removeAttribute('data-current');
    slide.inert = true;
    const item = products.find(product => product.id === slide.dataset.product);
    const link = slide.querySelector('.film-info a');
    if (item) link.setAttribute('aria-label', 'Об аромате ' + item.name);
    const video = videos[index];
    if (video) {
      video.addEventListener('playing', () => {
        if (slide === slides[current] && !motion.matches) video.setAttribute('data-ready', '');
        updatePlayback();
      });
      video.addEventListener('pause', updatePlayback);
      video.addEventListener('ended', updatePlayback);
      video.addEventListener('error', () => {
        video.removeAttribute('data-ready');
        updatePlayback();
      });
    }
  }
  playback.addEventListener('click', () => {
    const video = videos[current];
    playbackPaused = !video.paused && !video.ended;
    if (video.ended) video.currentTime = 0;
    syncVideo();
  });
  document.addEventListener('visibilitychange', syncVideo);
  motion.addEventListener('change', () => {
    paint();
    syncVideo();
  });
  new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= .42;
    syncVideo();
  }, { threshold: .42 }).observe(stage);
  const initial = Math.max(0, slides.findIndex(slide => slide.dataset.product === pageParams.get('pick')));
  slides[initial].setAttribute('data-intro', '');
  go(initial, 'instant');
  new ResizeObserver(() => go(current, 'instant')).observe(stage);
}

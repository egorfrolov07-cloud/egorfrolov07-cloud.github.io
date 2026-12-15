{
  const stage = select('.season-stage');
  const slides = [...stage.querySelectorAll('.winter-shot')];
  const artboard = select('.season-art');
  const artwork = slides.map(slide => artboard.querySelector(`[data-shot="${slide.dataset.shot}"]`));
  const videos = artwork.map(art => art.querySelector('video'));
  const counter = select('#season-page');
  const progress = select('.film-track i');
  const playback = select('.film-motion');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const narrowScreen = matchMedia('(max-width: 700px)');
  const sourceFor = video => narrowScreen.matches ? video.dataset.mobileSrc : video.dataset.src;
  const displayNumber = numeral => String(numeral).padStart(2, '0');
  let current = -1;
  let inView = false;
  let frame = 0;
  let drag = null;
  let playbackPaused = false;
  let blocked = false;

  function shouldPlay(index) {
    return index === current && inView && !document.hidden && !motion.matches && !playbackPaused;
  }

  function warm(index) {
    const video = videos[index];
    if (!video || video.hasAttribute('src') || motion.matches || document.hidden) return;
    video.preload = 'auto';
    video.src = sourceFor(video);
  }

  function warmNext() {
    if (!inView || motion.matches || document.hidden) return;
    if (videos.some(video => video?.hasAttribute('src') && video.readyState < 2 && !video.error)) return;
    // На медленной сети оставляем запас для текущего ролика перед загрузкой соседних.
    const active = videos[current];
    if (active && !active.paused && !active.error) {
      const { buffered, currentTime, duration } = active;
      const target = Math.min(duration, currentTime + 2.5);
      if (!buffered.length || buffered.end(buffered.length - 1) + .05 < target) return;
    }
    const next = [current + 1, current - 1, current + 2, current - 2]
      .find(index => videos[index] && !videos[index].hasAttribute('src'));
    if (next !== undefined) warm(next);
  }

  function updatePlayback() {
    const video = videos[current];
    const paused = !video || video.paused || video.ended;
    playback.hidden = !video || Boolean(video.error) || motion.matches || !inView;
    playback.toggleAttribute('data-blocked', blocked && paused);
    playback.toggleAttribute('data-paused', paused);
    playback.setAttribute('aria-label', paused ? 'Воспроизвести ролик' : 'Поставить ролик на паузу');
  }

  function syncVideo() {
    const video = videos[current];
    if (!video) {
      updatePlayback();
      return;
    }
    // Соседние ролики можно подгрузить, но запускать нужно только видимый.
    video.autoplay = shouldPlay(current);
    if (!video.autoplay) {
      video.pause();
      if (motion.matches) video.removeAttribute('data-ready');
    } else if (video.paused || video.ended) {
      video.muted = true;
      warm(current);
      if (video.ended) video.currentTime = 0;
      const index = current;
      video.play().catch(error => {
        if (error.name === 'NotAllowedError' && shouldPlay(index) && video.paused) {
          blocked = true;
          updatePlayback();
        }
      });
    }
    updatePlayback();
    warmNext();
  }

  function activate(index) {
    if (index === current) return;
    const previous = slides[current];
    if (previous) {
      previous.removeAttribute('data-current');
      previous.removeAttribute('data-intro');
      previous.inert = true;
      videos[current].autoplay = false;
      videos[current].pause();
    }
    const slide = slides[index];
    current = index;
    blocked = false;
    slide.inert = false;
    slide.setAttribute('data-current', '');
    counter.textContent = displayNumber(index + 1) + ' / ' + displayNumber(slides.length);
    syncVideo();
  }

  // Слайды с текстом листаются нативно, а флаконы смешиваются на одном неподвижном фоне.
  function paint() {
    const width = stage.clientWidth;
    const position = Math.min(slides.length - 1, Math.max(0, stage.scrollLeft / width));
    progress.style.transform = 'translateX(' + position * 100 + '%)';
    const closest = Math.round(position);
    const resting = motion.matches || Math.abs(position - closest) * width <= 1;
    const lower = resting ? closest : Math.floor(position);
    const mix = resting ? 0 : position - lower;
    const eased = mix * mix * (3 - 2 * mix);

    for (const [index, art] of artwork.entries()) {
      const visible = index === lower || (mix > 0 && index === lower + 1);
      if (!visible && art.hasAttribute('data-visible')) {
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

  for (const [index, slide] of slides.entries()) {
    slide.removeAttribute('data-current');
    slide.inert = true;
    const item = products.find(product => product.id === slide.dataset.product);
    const link = slide.querySelector('.film-info a');
    if (item) {
      link.setAttribute('aria-label', 'Об аромате ' + item.name);
      link.after(node('span', money.format(item.price) + ' за ' + item.unit, 'film-price'));
      slide.querySelector('h2').after(node('span', item.brand, 'film-brand'));
    }
    const video = videos[index];
    if (video) {
      video.addEventListener('progress', () => {
        if (index === current) warmNext();
      });
      video.addEventListener('loadeddata', () => {
        if (video.currentTime > 0 && !motion.matches) video.setAttribute('data-ready', '');
        warmNext();
      });
      video.addEventListener('playing', () => {
        if (!shouldPlay(index)) {
          video.pause();
          return;
        }
        blocked = false;
        video.setAttribute('data-ready', '');
        updatePlayback();
      });
      video.addEventListener('pause', updatePlayback);
      video.addEventListener('ended', () => {
        if (shouldPlay(index)) syncVideo();
      });
      video.addEventListener('error', () => {
        video.removeAttribute('data-ready');
        updatePlayback();
        warmNext();
      });
    }
  }
  playback.addEventListener('click', () => {
    const video = videos[current];
    playbackPaused = !video.paused && !video.ended;
    syncVideo();
  });
  // Если браузер ждёт жест, достаточно коснуться самого слайда.
  stage.addEventListener('click', event => {
    if (blocked && !event.target.closest('a') && shouldPlay(current)) syncVideo();
  });
  document.addEventListener('visibilitychange', syncVideo);
  window.addEventListener('pageshow', syncVideo);
  // Меняем формат вместе с <picture>, сохраняя кадр даже на паузе.
  narrowScreen.addEventListener('change', () => {
    for (const [index, video] of videos.entries()) {
      if (!video?.hasAttribute('src') || video.getAttribute('src') === sourceFor(video)) continue;
      const time = video.currentTime;
      video.pause();
      video.removeAttribute('data-ready');
      video.removeAttribute('src');
      video.load();
      if (index !== current || motion.matches || document.hidden) continue;
      warm(index);
      if (time) video.currentTime = time;
      syncVideo();
    }
  });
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
  if (!location.hash || location.hash === '#top' || location.hash === '#winter') warm(initial);
  go(initial, 'instant');
  new ResizeObserver(() => go(current, 'instant')).observe(stage);
}

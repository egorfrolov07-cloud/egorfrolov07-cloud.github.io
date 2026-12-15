{
  const hero = document.querySelector('#bloom');
  const scene = hero.querySelector('.hero-scene');
  const reveal = hero.querySelector('.monogram-reveal');
  const track = hero.querySelector('.bloom-track span');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let start = 0;
  let distance = 220;
  let progress = 0;
  let lastTime = 0;
  let near = false;

  // Неподвижные слои одной фотографии. Мягкие края перекрываются вдоль ветки.
  const flower = reveal.querySelector('img');
  const layers = [22, 34, 46, 58, 70, 82, 100].map(end => {
    const layer = end === 100 ? flower : flower.cloneNode();
    if (layer !== flower) {
      const mask = 'linear-gradient(black ' + (end - 11) + '%, transparent ' + (end + 11) + '%)';
      layer.style.webkitMaskImage = mask;
      layer.style.maskImage = mask;
      reveal.insertBefore(layer, flower);
    }
    return layer;
  });
  const clamp = value => Math.max(0, Math.min(1, value));

  function render() {
    layers.forEach((layer, i) => {
      const t = clamp(progress * 3 - i / 3);
      const opacity = String(t * t * (3 - 2 * t));
      if (layer.style.opacity !== opacity) layer.style.opacity = opacity;
    });
    track.style.transform = 'scaleX(' + progress + ')';
  }

  function draw(time) {
    frame = 0;
    const target = clamp((window.scrollY - start) / distance);
    // Учитываем время между кадрами и ограничиваем скорость после резкого свайпа.
    const dt = lastTime ? Math.min(time - lastTime, 40) : 16;
    const delta = target - progress;
    const step = Math.min(dt / 850, Math.abs(delta) * (1 - Math.exp(-dt / 125)));
    progress = Math.abs(delta) < .001 ? target : progress + Math.sign(delta) * step;
    render();
    lastTime = progress === target ? 0 : time;
    if (progress !== target) requestDraw();
  }

  function requestDraw() {
    if (!frame && near && !motion.matches) frame = requestAnimationFrame(draw);
  }

  function measure() {
    const bounds = hero.getBoundingClientRect();
    distance = Math.max(1, bounds.height - scene.getBoundingClientRect().height);
    // На телефоне панель браузера может скрыться, увеличив видимую высоту.
    start = Math.min(window.scrollY + bounds.top, document.documentElement.scrollHeight - innerHeight - distance);
    requestDraw();
  }

  function configure() {
    hero.classList.toggle('has-bloom', !motion.matches);
    cancelAnimationFrame(frame);
    frame = lastTime = 0;
    progress = motion.matches ? 1 : 0;
    render();
    measure();
  }

  const geometry = new ResizeObserver(measure);
  geometry.observe(hero);
  geometry.observe(hero.closest('main'));
  new IntersectionObserver(([entry]) => {
    near = entry.isIntersecting;
    hero.classList.toggle('is-near', near);
    if (near) {
      window.addEventListener('scroll', requestDraw, { passive: true });
      measure();
    } else {
      window.removeEventListener('scroll', requestDraw);
      cancelAnimationFrame(frame);
      frame = lastTime = 0;
      if (!motion.matches) {
        progress = 0;
        render();
      }
    }
  }, { rootMargin: '220px 0px' }).observe(hero);
  window.addEventListener('pageshow', measure);
  window.addEventListener('resize', measure, { passive: true });
  motion.addEventListener('change', configure);
  configure();
}

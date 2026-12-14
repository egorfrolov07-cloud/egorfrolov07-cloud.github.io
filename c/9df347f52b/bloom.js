{
  const hero = document.querySelector('#bloom');
  const scene = hero.querySelector('.hero-scene');
  const stage = hero.querySelector('.monogram-stage');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let start = 0;
  let distance = 220;
  let lastProgress = -1;

  function draw() {
    frame = 0;
    const progress = Math.max(0, Math.min(1, (window.scrollY - start) / distance));
    if (progress === lastProgress) return;
    lastProgress = progress;
    stage.style.setProperty('--bloom', progress);
  }

  function requestDraw() {
    if (!frame && !motion.matches) frame = requestAnimationFrame(draw);
  }

  function measure() {
    const bounds = hero.getBoundingClientRect();
    start = window.scrollY + bounds.top;
    distance = Math.max(1, bounds.height - scene.getBoundingClientRect().height);
    requestDraw();
  }

  function configure() {
    hero.classList.toggle('has-bloom', !motion.matches);
    measure();
  }

  // Закрепление и размеры задаёт CSS. При прокрутке меняется только трансформация слоёв.
  const geometry = new ResizeObserver(measure);
  geometry.observe(hero);
  geometry.observe(hero.closest('main'));
  new IntersectionObserver(([entry]) => {
    hero.classList.toggle('is-near', entry.isIntersecting);
    if (entry.isIntersecting) {
      window.addEventListener('scroll', requestDraw, { passive: true });
      requestDraw();
    } else {
      window.removeEventListener('scroll', requestDraw);
    }
  }, { rootMargin: '220px 0px' }).observe(hero);
  window.addEventListener('pageshow', measure);
  motion.addEventListener('change', configure);
  configure();
}

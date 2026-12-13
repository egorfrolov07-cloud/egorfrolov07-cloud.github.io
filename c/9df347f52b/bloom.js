{
  const hero = document.querySelector('#bloom');
  const scene = hero.querySelector('.hero-scene');
  const header = document.querySelector('header');
  const reveal = hero.querySelector('#flower-reveal');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let start = 0;
  let distance = 220;
  let lastProgress = -1;

  function draw() {
    frame = 0;
    if (motion.matches) return;
    const passed = window.scrollY - start;
    const progress = Math.round(Math.max(0, Math.min(1, passed / distance)) * 1000) / 1000;
    if (progress === lastProgress) return;
    lastProgress = progress;
    const edge = 224 + progress * 562;
    reveal.setAttribute('y1', edge);
    reveal.setAttribute('y2', edge + 20);
    hero.style.setProperty('--bloom', progress);
  }

  function requestDraw() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function configure() {
    hero.classList.toggle('has-bloom', !motion.matches);
    const headerHeight = getComputedStyle(header).position === 'sticky' ? header.offsetHeight : 0;
    const fits = scene.offsetHeight <= Math.max(0, window.innerHeight - headerHeight) + 2;
    const pinned = !motion.matches && fits;
    hero.classList.toggle('is-pinned', pinned);
    start = window.scrollY + hero.getBoundingClientRect().top - headerHeight;
    distance = pinned ? Math.max(1, hero.offsetHeight - scene.offsetHeight) : 220;
    requestDraw();
  }

  window.addEventListener('scroll', requestDraw, { passive: true });
  window.addEventListener('resize', configure);
  window.addEventListener('pageshow', configure);
  motion.addEventListener('change', configure);
  document.fonts.ready.then(configure);
  configure();
}

{
  const season = select('#winter');
  const stage = season.querySelector('.season-stage');
  const story = select('#season-story');
  const link = select('#season-link');
  const controls = season.querySelector('.season-controls');
  const choices = season.querySelector('.season-choices');
  const picks = [
    { id: 'dries-van-noten-soie-malaquais', shot: 'soie', notes: 'Каштан и какао в мягком аккорде шёлка.' },
    { id: 'boadicea-the-victorious-bodacious', shot: 'bodacious', notes: 'Вишня в коньяке, пряная гвоздика и дымный табак.' },
    { id: 'hfc-devils-intrigue', shot: 'intrigue', notes: 'Белый чай, сливочный сандал и ваниль.' },
  ].flatMap(pick => {
    const item = products.find(product => product.id === pick.id);
    return item ? [{ ...pick, item, visual: stage.querySelector(`[data-shot="${pick.shot}"]`) }] : [];
  });
  let current = -1;
  let pointer = null;

  function show(index, direction = 1) {
    if (index === current) return;
    const { item, notes } = picks[index];
    stage.style.setProperty('--entry-x', direction < 0 ? '-14%' : '14%');
    stage.style.setProperty('--entry-angle', direction < 0 ? '-16deg' : '16deg');
    current = index;
    for (const [position, pick] of picks.entries()) {
      const active = position === index;
      pick.visual.toggleAttribute('data-current', active);
      if (active && pick.visual.hasAttribute('data-live')) {
        for (const effect of pick.visual.getAnimations({ subtree: true })) {
          if (effect instanceof CSSAnimation) effect.currentTime = 0;
        }
      }
      if (active) pick.visual.setAttribute('data-live', '');
      pick.visual.inert = !active;
      pick.button.setAttribute('aria-pressed', active);
    }
    story.replaceChildren(
      node('p', item.brand, 'season-brand'), node('h2', item.name),
      node('p', notes, 'season-notes'), node('p', money.format(item.price) + ' / ' + item.unit, 'season-price'),
    );
    story.setAttribute('data-live', '');
    const params = new URLSearchParams({ v: previewVersion, id: item.id, from: 'winter' });
    link.href = 'aroma.html?' + params;
    link.setAttribute('aria-label', 'Об аромате ' + item.name);
  }

  function step(direction) {
    show((current + direction + picks.length) % picks.length, direction);
  }

  // Частицы веером выходят из сопла и исчезают. Каждый запуск выглядит одинаково.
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

  for (const [index, pick] of picks.entries()) {
    const button = node('button', '');
    button.type = 'button';
    button.setAttribute('aria-controls', story.id);
    const number = node('span', String(index + 1).padStart(2, '0'));
    number.setAttribute('aria-hidden', 'true');
    button.append(number, pick.item.name);
    button.addEventListener('click', () => show(index, index < current ? -1 : 1));
    choices.append(button);
    pick.button = button;
  }
  for (const button of controls.querySelectorAll('[data-step]')) {
    button.addEventListener('click', () => step(Number(button.dataset.step)));
  }
  choices.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    step(event.key === 'ArrowLeft' ? -1 : 1);
    picks[current].button.focus();
  });
  stage.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'touch' || !event.isPrimary) return;
    pointer = { x: event.clientX, y: event.clientY };
  });
  stage.addEventListener('pointercancel', () => { pointer = null; });
  stage.addEventListener('pointerup', event => {
    if (!pointer || !event.isPrimary) return;
    const deltaX = event.clientX - pointer.x;
    const deltaY = event.clientY - pointer.y;
    pointer = null;
    if (Math.abs(deltaX) > Math.max(42, Math.abs(deltaY) * 1.5)) step(deltaX < 0 ? 1 : -1);
  });
  if (picks.length) {
    show(Math.max(0, picks.findIndex(pick => pick.id === pageParams.get('pick'))));
    controls.hidden = picks.length < 2;
  }
}

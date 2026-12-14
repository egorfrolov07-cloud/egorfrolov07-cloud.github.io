{
  const stage = select('.showcase-stage');
  const art = select('.showcase-art');
  const info = select('.showcase-info');
  const rail = select('.swatches');
  const [prev,next] = stage.querySelectorAll('.mood-arrows button');
  const picks = ['rhode-highlight-milk','charlotte-beautiful-skin','prada-reveal',
    'tarte-cc','color-wow-dream-coat','bum-bum-scrub'].map(id => cosmetics.find(item => item.id === id));
  const initial = Math.max(0, picks.findIndex(item => item.id === pageParams.get('beauty')));
  let current = -1;
  let start;
  let dragged = false;

  function show(index, direction = 1) {
    index = (index + picks.length) % picks.length;
    if (index === current) return;
    current = index;
    const item = picks[index];
    stage.style.setProperty('--direction', Math.sign(direction));
    for (const [i,button] of [...rail.children].entries()) button.setAttribute('aria-pressed', i === index);
    const shot = node('div', '', 'beauty-shot');
    const background = node('div', '', 'texture');
    background.dataset.sku = item.id;
    shot.append(background, productPhoto(item, true));
    art.lastElementChild?.removeAttribute('data-front');
    // Во время смены сохраняем только один предыдущий кадр.
    if (art.childElementCount > 1) art.firstElementChild.remove();
    shot.setAttribute('data-front', '');
    art.append(shot);

    const copy = node('div');
    const name = node('h3', item.name);
    const link = node('a', 'О средстве', 'cta');
    link.href = productUrl(item, new URLSearchParams({v:previewVersion, from:'showcase'}));
    art.href = link.href;
    art.setAttribute('aria-label', item.brand + ' ' + item.name);
    link.setAttribute('aria-label', 'О средстве ' + item.name);
    const action = node('div', '', 'showcase-action');
    action.append(link, node('strong', money.format(item.price) + ' / шт.'));
    copy.append(node('p', item.brand, 'beauty-brand'), name,
      node('p', item.type + ' · ' + item.effect, 'beauty-effect'), action);
    info.replaceChildren(copy);
  }

  for (const [i,item] of picks.entries()) {
    const button = node('button');
    const swatch = node('span', '', 'texture');
    swatch.dataset.sku = item.id;
    button.append(swatch);
    button.type = 'button';
    button.title = item.brand + ' · ' + item.name;
    button.setAttribute('aria-label', button.title);
    button.onclick = () => show(i,i-current);
    rail.append(button);
  }
  prev.onclick = () => show(current-1,-1);
  next.onclick = () => show(current+1);
  stage.onkeydown = event => {
    if (event.altKey || event.ctrlKey || event.metaKey || !['ArrowRight','ArrowLeft'].includes(event.key)) return;
    event.preventDefault();
    const step = event.key === 'ArrowRight' ? 1 : -1;
    const onLink = info.contains(event.target);
    show(current+step,step);
    if (onLink) info.querySelector('a').focus({preventScroll:true});
    else if (rail.contains(event.target)) rail.children[current].focus({preventScroll:true});
  };
  art.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0) return;
    dragged = false;
    start = {x:event.clientX, y:event.clientY};
    art.setPointerCapture(event.pointerId);
  };
  art.onpointercancel = () => { start = null; };
  art.onpointerup = event => {
    if (!start) return;
    const dx = start.x-event.clientX;
    const dy = start.y-event.clientY;
    start = null;
    dragged = Math.abs(dx) > Math.max(32, Math.abs(dy));
    if (dragged) show(current+Math.sign(dx),dx);
  };
  art.onclick = event => { if (dragged) event.preventDefault(); };
  // Не конкурируем с первым роликом за трафик.
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      stage.classList.add('in-range');
      if (current < 0) show(initial);
      observer.disconnect();
    }
  }, {rootMargin:'100px'});
  observer.observe(stage);
}

{
  const list = select('#mood-list');
  const [left, right] = document.querySelectorAll('#moods .mood-arrows button');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  function ingredient(index, deferred = false) {
    const crop = node('span', '', 'mood-photo');
    const image = new Image();
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    image.fetchPriority = 'low';
    if (deferred) image.dataset.src = 'ingredients.webp';
    else image.src = 'ingredients.webp';
    image.style.left = -100 * (index % 3) + '%';
    image.style.top = -100 * Math.floor(index / 3) + '%';
    crop.append(image);
    return crop;
  }
  for (const [key, mood] of Object.entries(moods)) {
    const link = node('a', '', 'mood');
    link.href = 'catalog.html?' + new URLSearchParams({v: previewVersion, mood: key});
    const label = node('div', '', 'mood-label');
    label.append(node('h3', mood.title), node('span', mood.caption));
    const art = mood.image % 2 ? node('span', '', 'texture mood-photo') : ingredient(mood.image, true);
    if (mood.image % 2) art.dataset.sku = mood.beauty[0];
    link.append(art, label);
    list.append(link);
  }
  // Сначала даём ролику набрать буфер. При прокрутке сразу показываем следующую рубрику.
  const season = select('#winter');
  const upcoming = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) loadArt();
  }, {rootMargin: '0px 0px -2px'});
  function loadArt() {
    upcoming.disconnect();
    list.classList.add('in-range');
    season.removeEventListener('progress', buffered, true);
    for (const img of document.querySelectorAll('#mood-list img[data-src], .silk[data-src]')) {
      img.src = img.dataset.src;
      delete img.dataset.src;
    }
  }
  function buffered(event) {
    const video = event.target;
    if (video.buffered?.length && video.buffered.end(0) >= video.duration - .2) loadArt();
  }
  if (reduced.matches || (location.hash && !['#top','#winter'].includes(location.hash))) loadArt();
  else {
    upcoming.observe(select('#moods'));
    upcoming.observe(select('#quiz'));
    season.addEventListener('progress', buffered, true);
    setTimeout(loadArt, 8000);
  }
  function browse(direction) {
    const distance = list.children[1].offsetLeft - list.children[0].offsetLeft;
    list.scrollBy({left: distance * direction, behavior: reduced.matches ? 'instant' : 'smooth'});
  }
  function updateArrows() {
    left.disabled = list.scrollLeft <= 1;
    right.disabled = list.scrollWidth - list.scrollLeft <= list.clientWidth + 1;
  }
  left.onclick = () => browse(-1);
  right.onclick = () => browse(1);
  list.addEventListener('scroll', updateArrows, {passive: true});
  new ResizeObserver(updateArrows).observe(list);

  const dialog = select('#finder');
  const step = select('#step');
  const previous = select('#previous');
  const position = select('#position');
  const chooseBeauty = select('#choose-beauty');
  let answers = [];
  let page = 0;

  function setResult(code) {
    const url = new URL(location.href);
    if (code) url.searchParams.set('blend', code);
    else url.searchParams.delete('blend');
    url.hash = 'quiz';
    history.replaceState(history.state, '', url);
  }

  function resultCard({ item, reason }) {
    const card = node('article', '', 'match');
    const link = node('a');
    link.href = 'aroma.html?' + new URLSearchParams({v: previewVersion, from: 'quiz', blend: answers.join(''), id: item.id});
    const info = node('div', '', 'match-info');
    info.append(node('small', item.brand), node('h3', item.name), node('p', reason));
    link.append(productPhoto(item), info);
    const order = node('div', '', 'match-order');
    const add = addButton(item, 'В корзину');
    add.addEventListener('click', () => {
      select('#match-status').textContent = item.name + ' · 5 мл в корзине';
    });
    order.append(node('strong', money.format(item.price) + ' / ' + item.unit), add);
    card.append(link, order);
    return card;
  }

  function results(title) {
    setResult(answers.join(''));
    position.textContent = 'Сирень';
    title.textContent = 'Ваши три аромата';
    const cards = node('div', '', 'matches');
    cards.append(...recommendations(answers).map(resultCard));
    const actions = node('div', '', 'match-actions');
    const reset = node('button', 'Пройти заново');
    reset.onclick = () => { answers = []; show(0); };
    const status = node('span');
    status.id = 'match-status';
    status.setAttribute('role','status');
    const cart = node('button', 'Открыть корзину →');
    cart.onclick = () => select('#cart').showModal();
    actions.append(reset, status, cart);
    step.append(title, cards, actions);
  }

  function ask(title) {
    const question = questions[page];
    title.textContent = question.title;
    position.textContent = 'Вопрос ' + (page + 1) + ' из ' + questions.length;
    const controls = node('div', '', 'answers');
    for (const [index, [text]] of question.choices.entries()) {
      const button = node('button', text);
      button.setAttribute('aria-pressed', answers[page] === index);
      button.onclick = () => {
        answers[page] = index;
        show(page + 1);
      };
      controls.append(button);
    }
    const copy = node('div', '', 'question-copy');
    copy.append(title, controls);
    const visual = node('div', '', 'question-art');
    const photos = [5, [0,2,3,1][answers[0]], [2,1,5,7][answers[1]], [6,5,7,4][answers[2]], [3,0,4,8][answers[3]]];
    visual.append(ingredient(photos[page]));
    step.append(visual, copy);
  }

  function show(index) {
    page = index;
    previous.disabled = !page;
    step.replaceChildren();
    const title = node('h2');
    title.id = 'step-title';
    title.tabIndex = -1;
    dialog.classList.toggle('finished', page === questions.length);
    if (page === questions.length) results(title);
    else {
      if (new URL(location.href).searchParams.has('blend')) setResult('');
      ask(title);
    }
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    title.focus({ preventScroll: true });
  }
  function chooseEffect(selected) {
    const visual = node('div', '', 'question-art texture');
    const copy = node('div', '', 'question-copy');
    const title = node('h2', 'Какого эффекта хочется?');
    title.id = 'step-title';
    title.tabIndex = -1;
    const links = node('div', '', 'effect-options');
    const showTexture = item => { visual.dataset.sku = item.id; };
    for (const item of cosmetics) {
      const link = node('a');
      link.href = productUrl(item, new URLSearchParams({v:previewVersion, from:'effects'}));
      const swatch = node('span', '', 'texture');
      swatch.dataset.sku = item.id;
      const name = node('span', item.effect);
      name.append(node('small', item.type + ' · ' + item.brand));
      link.append(swatch, name);
      link.onfocus = link.onmouseenter = () => showTexture(item);
      links.append(link);
    }
    showTexture(selected || cosmetics[0]);
    copy.append(title, links);
    position.textContent = 'Косметика';
    previous.disabled = true;
    dialog.classList.remove('finished');
    dialog.classList.add('effects', 'in-range');
    step.replaceChildren(visual, copy);
    dialog.showModal();
    dialog.scrollTop = 0;
    if (selected) links.children[cosmetics.indexOf(selected)].focus();
    else title.focus({preventScroll:true});
  }
  chooseBeauty.onclick = () => chooseEffect();
  previous.onclick = () => show(page - 1);
  select('#begin').onclick = () => {
    answers = [];
    show(0);
  };
  dialog.addEventListener('close', () => {
    if (dialog.classList.contains('effects')) {
      dialog.classList.remove('effects', 'in-range');
      const url = new URL(location.href);
      url.searchParams.delete('effect');
      history.replaceState(history.state, '', url);
      chooseBeauty.focus({preventScroll:true});
      return;
    }
    if (new URL(location.href).searchParams.has('blend')) setResult('');
    select('#begin').focus({ preventScroll: true });
  });
  const code = pageParams.get('blend');
  const effect = cosmetics.find(item => item.id === pageParams.get('effect'));
  if (/^[0-3]{5}$/.test(code)) {
    answers = [...code].map(Number);
    show(questions.length);
  } else if (effect) chooseEffect(effect);
}

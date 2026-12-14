// Общий словарь каталога и пирамиды. Не смешиваем розу с розовым перцем.
const illustrated = ['Роза', 'Вишня', 'Бергамот', 'Ваниль', 'Сандал', 'Фиалка', 'Жасмин', 'Табак', 'Какао'];
const aliases = {
  'муск флауэр': 'hfc-musk-flower', 'девилс интриг дэвилс': 'hfc-devils-intrigue',
  'шик блоссом': 'hfc-chic-blossom', 'пинк мун': 'hfc-pink-moon',
  'веар лав эвривеар': 'hfc-wear-love', 'свит спойлд': 'hfc-sweet-spoiled',
  'дазлинг герлз': 'hfc-dazzling-girls','ай ванна би лавд бай ю':'hfc-i-wanna-be-loved-by-you',
  'рэп ми ин дримс врап': 'hfc-wrap-in-dreams', 'ор нуар': 'hfc-or-noir',
  'суа сои сое малаке малакэ малакуа малакай': 'dries-van-noten-soie-malaquais',
  'флер дю маль': 'dries-van-noten-fleur-du-mal', 'вельвет вайолет виолет': 'dries-van-noten-velvet-violet',
  'ваниль камуфляж': 'dries-van-noten-vanille-camouflage', 'гавана хавана голд': 'dries-van-noten-havana-gold',
  'роза карнивора': 'dries-van-noten-rosa-carnivora',
  'героин хироуин хероин': 'boadicea-the-victorious-heroine', 'бодейшес бодейшис бодэйшес бодасиус бодейшус': 'boadicea-the-victorious-bodacious'
};
const houses = { HFC: 'эйч эф си хфс', 'Dries Van Noten': 'дрис ван нотен', 'Boadicea the Victorious': 'боадицея боудика боадичея викториус' };
const normalize = text => text.toLowerCase().replace(/ё/g, 'е').replace(/['’]/g, '').replace(/[-&]/g, ' ');
function noteName(raw) {
  const name = raw.toLowerCase();
  if (name.includes('лист фиалки')) return 'Фиалка';
  if (name.includes('табачный лист')) return 'Табак';
  if (name.includes('бобы тонка')) return 'Бобы тонка';
  if (name.includes('жасмин')) return 'Жасмин';
  if (name.endsWith('ваниль')) return 'Ваниль';
  if (name.endsWith(' роза')) return 'Роза';
  return name[0].toUpperCase() + name.slice(1);
}
const library = new Map();
for (const item of products) {
  const profile = aromaProfiles[item.id];
  if (!profile) continue;
  const levels = profile.notes.map(line => line.split(', '));
  const notes = [...new Set(levels.flat().map(noteName))];
  const signature = levels.map(group => group.find(n => illustrated.includes(noteName(n))) || group[0]);
  if (item.id === 'boadicea-the-victorious-bodacious') signature.splice(0, 3, 'Вишня', 'Коньяк', 'Табак');
  if (item.id === 'hfc-devils-intrigue') signature.splice(0, 3, 'Белый чай', 'Сандал', 'Ваниль');
  const alias = Object.keys(aliases).find(key => aliases[key] === item.id);
  const search = normalize([item.brand, houses[item.brand], item.name, alias, ...profile.notes, ...notes].join(' '));
  library.set(item.id, { ...profile, levels, notes, signature, search });
}
const catalog = select('#products');
const favKey = 'siren-saved';
const seenKey = 'siren-seen';
function readIds(key) {
  try {
    return JSON.parse(localStorage.getItem(key)).filter(id => library.has(id));
  } catch { return []; }
}
function saveIds(key, ids) {
  try { localStorage.setItem(key, JSON.stringify(ids)); } catch {}
}
let saved = new Set(readIds(favKey));
let noticeTimer;
function notify(text) {
  const toast = select('#notice');
  toast.textContent = text;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => toast.textContent = '', 2000);
}
function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const use = document.createElementNS(svg.namespaceURI, 'use');
  use.setAttribute('href', 'icons.svg#' + name);
  svg.setAttribute('aria-hidden', 'true');
  svg.append(use);
  return svg;
}
function iconButton(name, label, action) {
  const button = node('button', '', 'icon ' + name);
  button.type = 'button';
  button.title = label;
  button.setAttribute('aria-label', label);
  button.append(icon(name));
  button.onclick = action;
  return button;
}
function refreshSaved() {
  const link = select('#saved');
  link.querySelector('span').textContent = saved.size || '';
  link.setAttribute('aria-label', onlySaved && catalog ? 'Вернуться в каталог' : 'Избранное ' + saved.size);
  for (const heart of document.querySelectorAll('[data-heart]')) {
    const active = saved.has(heart.dataset.heart);
    const label = (active ? 'Убрать из избранного ' : 'В избранное ') + heart.dataset.name;
    heart.setAttribute('aria-pressed', active);
    heart.setAttribute('aria-label', label);
    heart.title = label;
  }
}
function favorite(item) {
  const button = iconButton('heart', 'В избранное ' + item.name, () => {
    if (saved.has(item.id)) saved.delete(item.id);
    else saved.add(item.id);
    saveIds(favKey, [...saved]);
    if (catalog && onlySaved) renderCatalog();
    refreshSaved();
    if (!select('#preview').open) notify(saved.has(item.id) ? 'В избранном · ' + item.name : 'Удалено из избранного');
  });
  button.dataset.heart = item.id;
  button.dataset.name = item.name;
  return button;
}
function sample(name) {
  const index = illustrated.indexOf(name);
  if (index < 0) return null;
  const photo = node('span', '', 'ingredient');
  photo.style.backgroundPosition = (index % 3) * 50 + '% ' + Math.floor(index / 3) * 50 + '%';
  return photo;
}
function scentLink(raw) {
  const name = noteName(raw);
  const link = node('a', raw, 'scent-link');
  link.href = 'catalog.html?' + new URLSearchParams({v: previewVersion, note: name});
  const image = sample(name);
  if (image) link.prepend(image);
  return link;
}
function purchase(item) {
  const bar = node('div', '', 'purchase');
  const price = node('p', '', 'card-price');
  price.append(node('strong', money.format(item.price)), node('span', ' / ' + item.unit));
  bar.append(price, addButton(item, 'Добавить ' + item.unit + ' в корзину'));
  return bar;
}
function quickView(item, href) {
  const panel = select('#preview');
  const profile = library.get(item.id);
  const title = node('h2', item.name);
  title.id = 'quick-title';
  const info = node('div', '', 'quick-info');
  const link = node('a', 'Все ноты и описание →', 'more');
  link.href = href;
  info.append(node('small', item.brand), title, node('p', profile.description), link, purchase(item));
  select('#quick-body').replaceChildren(productPhoto(item, true), info, favorite(item));
  refreshSaved();
  panel.showModal();
  panel.scrollTop = 0;
}
function cardFor(item, context = catalogParams(), main = false) {
  const card = node('article', '', 'card');
  if (main) card.id = 'product-' + item.id;
  const link = node('a', '', 'card-link');
  const params = new URLSearchParams(context);
  params.set('id', item.id);
  link.href = 'aroma.html?' + params;
  const profile = library.get(item.id);
  link.append(productPhoto(item), node('small', item.brand, 'card-brand'), node('h3', item.name),
    node('p', profile.signature.map(noteName).join(' · '), 'card-notes'));
  const bottom = node('div', '', 'card-bottom');
  const price = node('p', '', 'card-price');
  price.append(node('strong', money.format(item.price)), node('span', ' / ' + item.unit));
  const add = addButton(item);
  add.title = 'Добавить ' + item.unit + ' в корзину';
  add.replaceChildren(icon('plus'), icon('check'));
  bottom.append(price, add);
  card.append(link, favorite(item), iconButton('eye', 'Быстрый просмотр ' + item.name, () => quickView(item, link.href)), bottom);
  return card;
}
function compare(items) {
  const table = node('table');
  for (const [label, value] of [
    ['Аромат', item => item.name], ['Бренд', item => item.brand], ['За 5 мл', item => money.format(item.price)],
    ['Верхние ноты', item => aromaProfiles[item.id].notes[0]],
    ['Сердце', item => aromaProfiles[item.id].notes[1]], ['База', item => aromaProfiles[item.id].notes[2]],
    ['Страна', item => aromaCountries[item.brand]], ['Выбрать', item => addButton(item)]
  ]) {
    const row = table.insertRow();
    const heading = node('th', label);
    heading.scope = 'row';
    row.append(heading);
    for (const item of items) {
      const cell = row.insertCell();
      if (label === 'Аромат') cell.append(productPhoto(item));
      cell.append(value(item));
    }
  }
  select('#compare-body').replaceChildren(table);
  select('#comparison').showModal();
}

// Параметры хранятся в ссылке и переживают переход на страницу аромата.
const onlySaved = pageParams.get('saved') === '1';
const options = select('#options');
const query = select('#query');
const sort = select('#sort');
const fields = ['brand', 'note', 'min', 'max', 'mood'];
let active = new URLSearchParams();
function catalogState() {
  const state = catalogParams(query.value.trim(), category);
  if (onlySaved) state.set('saved', '1');
  for (const [key, val] of active) state.append(key, val);
  if (sort.value) state.set('sort', sort.value);
  if (catalog.classList.contains('large')) state.set('large', '1');
  return state;
}
function matching(filters) {
  const words = normalize(query.value).split(/\s+/).filter(Boolean);
  const brands = filters.getAll('brand');
  const notes = filters.getAll('note');
  const mood = moods[filters.get('mood')];
  const items = products.filter(item => {
    const profile = library.get(item.id);
    return profile && (!onlySaved || saved.has(item.id)) && (category === 'Все' || category === item.category)
      && (!mood || mood.ids.includes(item.id))
      && (!brands.length || brands.includes(item.brand)) && (!notes.length || notes.some(n => profile.notes.includes(n)))
      && (!filters.get('min') || item.price >= Number(filters.get('min')))
      && (!filters.get('max') || item.price <= Number(filters.get('max')))
      && words.every(word => profile.search.includes(word));
  });
  const featured = mood?.ids || ['dries-van-noten-soie-malaquais', 'hfc-devils-intrigue', 'boadicea-the-victorious-bodacious', 'hfc-pink-moon'];
  const rank = item => featured.includes(item.id) ? featured.indexOf(item.id) : featured.length;
  if (sort.value === 'name') items.sort((a,b) => a.name.localeCompare(b.name));
  else if (sort.value) items.sort((a,b) => (a.price-b.price) * (sort.value === 'asc' ? 1 : -1));
  else items.sort((a,b) => rank(a)-rank(b));
  return items;
}
function plural(count) {
  const end = count % 10;
  return count + ' ' + ((count % 100 >= 11 && count % 100 <= 14) ? 'ароматов'
    : end === 1 ? 'аромат' : end >= 2 && end <= 4 ? 'аромата' : 'ароматов');
}
function renderCatalog(initial = false) {
  const state = catalogState();
  const items = matching(active);
  const mood = moods[active.get('mood')];
  if (!onlySaved) select('#catalog-title').textContent = mood?.title || 'Каталог';
  select('#mood-back').hidden = !mood;
  history.replaceState(history.state, '', '?' + state + (initial ? location.hash : ''));
  for (const button of select('#filters').children) button.setAttribute('aria-pressed', button.textContent === category);
  for (const button of select('#scents').children) button.setAttribute('aria-pressed', active.getAll('note').includes(button.textContent));
  select('#count').textContent = plural(items.length);
  const tags = select('#refinements');
  tags.replaceChildren();
  for (const [key, val] of active) {
    const text = key === 'mood' ? 'Подборка «' + mood.title + '»' :
      key === 'min' ? 'От ' + money.format(val) : key === 'max' ? 'До ' + money.format(val) : val;
    const tag = node('button', text + ' ×');
    tag.setAttribute('aria-label', 'Снять фильтр ' + text);
    tag.onclick = () => { active.delete(key, val); renderCatalog(); };
    tags.append(tag);
  }
  if (active.size || query.value) {
    const clear = node('button', 'Сбросить всё', 'clear');
    clear.onclick = () => { active = new URLSearchParams(); query.value = ''; renderCatalog(); };
    tags.append(clear);
  }
  if (onlySaved && items.length >= 2) {
    const launch = node('button', 'Сравнить · ' + items.length, 'compare');
    launch.onclick = () => compare(items);
    tags.append(launch);
  }
  const status = select('#status');
  status.hidden = Boolean(items.length);
  const perfume = category === 'Все' || category === 'Парфюмерия';
  select('#scents').hidden = !perfume;
  select('.toolbar').hidden = !perfume;
  status.textContent = !perfume ? 'Готовим раздел «' + category + '».'
    : onlySaved && !saved.size ? 'Здесь появятся ароматы, которые вы отметите сердечком.'
    : 'Таких ароматов пока нет. Попробуйте снять один из фильтров или изменить запрос.';
  catalog.replaceChildren(...items.map(item => cardFor(item, state, true)));
  const recent = select('#recent');
  const viewed = readIds(seenKey);
  recent.hidden = !perfume || onlySaved || !viewed.length || Boolean(query.value || active.size);
  const recentGrid = recent.querySelector('.grid');
  recentGrid.replaceChildren(...viewed.map(id => cardFor(products.find(p => p.id === id))));
  refreshSaved();
}
function setupCatalog() {
  if (onlySaved) {
    select('#catalog-title').textContent = 'Избранное';
    document.title = 'Избранное — Сирень';
    select('#saved').href = 'catalog.html?v=' + previewVersion;
    select('#saved').setAttribute('aria-current', 'page');
    select('#filters').hidden = true;
    const back = node('a', '← В каталог', 'back-link');
    back.href = select('#saved').href;
    select('#catalog').prepend(back);
  }
  const categories = [...select('#filters').children].map(el => el.textContent);
  if (!onlySaved && categories.includes(pageParams.get('category'))) category = pageParams.get('category');
  select('#filters').onclick = event => {
    const button = event.target.closest('button');
    if (!button) return;
    category = button.textContent;
    renderCatalog();
  };
  query.value = pageParams.get('q') || '';
  query.oninput = () => renderCatalog();
  sort.value = pageParams.get('sort') || '';
  if (sort.selectedIndex < 0) sort.selectedIndex = 0;
  sort.onchange = () => renderCatalog();
  const layout = select('#layout');
  function setLayout(large) {
    catalog.classList.toggle('large', large);
    layout.setAttribute('aria-pressed', large);
  }
  setLayout(pageParams.get('large') === '1');
  layout.onclick = () => { setLayout(!catalog.classList.contains('large')); renderCatalog(); };
  for (const name of illustrated) {
    const button = node('button', name);
    button.prepend(sample(name));
    button.onclick = () => {
      const wasSelected = active.getAll('note').includes(name);
      active.delete('note');
      if (!wasSelected) active.append('note', name);
      renderCatalog();
    };
    select('#scents').append(button);
  }
  const notes = new Set([...library.values()].flatMap(profile => profile.notes));
  const brands = new Set(products.map(item => item.brand));
  for (const [key, values] of [['brand', brands], ['note', notes]]) {
    for (const text of [...values].sort((a,b) => a.localeCompare(b,'ru'))) {
      const label = node('label', text);
      const input = node('input');
      input.type = 'checkbox';
      input.name = key;
      input.value = text;
      label.prepend(input);
      select('#' + key + 's').append(label);
    }
  }
  for (const [key,val] of pageParams) {
    if ((key === 'brand' && brands.has(val)) || (key === 'note' && notes.has(val))) active.append(key,val);
    if (['min','max'].includes(key) && /^\d+$/.test(val)) active.set(key,val);
    if (key === 'mood' && Object.hasOwn(moods, val) && !onlySaved) active.set(key,val);
  }
  function draft() {
    const filters = new URLSearchParams(new FormData(options));
    if (active.has('mood')) filters.set('mood', active.get('mood'));
    for (const key of ['min','max']) if (!filters.get(key)) filters.delete(key);
    return filters;
  }
  function updateCount() {
    const filters = draft();
    options.elements.max.min = filters.get('min') || '0';
    select('#apply').textContent = 'Показать · ' + matching(filters).length;
  }
  select('#open-filters').onclick = () => {
    for (const input of options.querySelectorAll('input')) {
      if (input.type === 'checkbox') input.checked = active.getAll(input.name).includes(input.value);
      else input.value = active.get(input.name) || '';
    }
    updateCount();
    select('#refine').showModal();
    select('#refine').scrollTop = 0;
  };
  options.oninput = updateCount;
  options.onreset = () => requestAnimationFrame(updateCount);
  options.onsubmit = event => {
    event.preventDefault();
    active = draft();
    select('#refine').close();
    renderCatalog();
  };
  renderCatalog(true);
  if (location.hash.startsWith('#product-')) {
    const card = document.getElementById(location.hash.slice(1));
    requestAnimationFrame(() => (card || select('#catalog')).scrollIntoView());
  }
}

function renderAroma() {
  const item = products.find(product => product.id === pageParams.get('id'));
  const profile = item && library.get(item.id);
  if (!profile) {
    select('#aroma-missing').hidden = false;
    return;
  }
  saveIds(seenKey, [item.id, ...readIds(seenKey).filter(id => id !== item.id)].slice(0, 4));
  const context = catalogParams(pageParams.get('q'), pageParams.get('category'));
  const back = select('#aroma-back');
  if (pageParams.get('from') === 'quiz' && /^[0-3]{5}$/.test(pageParams.get('blend'))) {
    context.set('blend', pageParams.get('blend'));
    back.href = './?' + context + '#quiz';
    back.lastChild.textContent = ' К результатам теста';
  } else if (pageParams.get('from') === 'winter') {
    context.set('pick', item.id);
    back.href = './?' + context;
    back.lastChild.textContent = ' К зимней подборке';
  } else {
    for (const [k,v] of pageParams) if ([...fields, 'saved', 'sort', 'large'].includes(k)) context.append(k,v);
    back.href = 'catalog.html?' + context + '#product-' + item.id;
    if (context.has('saved')) back.lastChild.textContent = ' В избранное';
  }
  document.title = item.brand + ' ' + item.name + ' — Сирень';
  const actions = select('.detail-tools');
  actions.append(favorite(item), iconButton('share', 'Поделиться ароматом', async () => {
    const url = new URL('aroma.html', location.href);
    url.search = new URLSearchParams({v: previewVersion, id: item.id});
    try {
      if (navigator.share) await navigator.share({title: document.title, url: url.href});
      else {
        await navigator.clipboard.writeText(url.href);
        notify('Ссылка скопирована');
      }
    } catch (error) {
      if (error.name !== 'AbortError') window.prompt('Скопируйте ссылку', url.href);
    }
  }));
  select('#aroma-brand').textContent = item.brand;
  select('#aroma-name').textContent = item.name;
  for (const raw of profile.signature) select('#signature').append(scentLink(noteName(raw)));
  select('#aroma-photo').append(productPhoto(item, true));
  select('#aroma-description').textContent = profile.description;
  select('#aroma-country').textContent = aromaCountries[item.brand] || 'Уточняйте в магазине';
  select('#aroma-concentration').textContent = profile.concentration || 'Парфюмерная вода (Eau de Parfum)';
  select('#aroma-volume').textContent = item.unit;
  select('#aroma-price').textContent = money.format(item.price);
  select('#aroma-actions').append(addButton(item, 'Добавить ' + item.unit + ' в корзину'));
  for (const [i, id] of ['#aroma-top','#aroma-heart','#aroma-base'].entries()) {
    profile.levels[i].forEach((raw,index) => {
      if (index) select(id).append(', ');
      select(id).append(scentLink(raw));
    });
  }
  const similar = products.filter(p => p !== item && library.has(p.id)).map(p => ({
    product: p, common: library.get(p.id).notes.filter(n => profile.notes.includes(n))
  })).filter(p => p.common.length).sort((a,b) => b.common.length - a.common.length).slice(0,4);
  for (const {product,common} of similar) {
    const card = cardFor(product);
    card.querySelector('.card-notes').textContent = common.slice(0,3).join(' · ');
    select('#related .grid').append(card);
  }
  select('#related').hidden = !similar.length;
  select('#aroma-detail').hidden = false;
  const bar = select('#buy-bar');
  bar.append(purchase(item));
  new IntersectionObserver(([entry]) => {
    bar.hidden = entry.isIntersecting || entry.boundingClientRect.top > 0;
  }).observe(select('.aroma-purchase'));
  refreshSaved();
}

if (catalog) setupCatalog();
else renderAroma();
function reloadSelection() {
  saved = new Set(readIds(favKey));
  if (catalog) renderCatalog(true);
  else refreshSaved();
}
window.addEventListener('pageshow', event => { if (event.persisted) reloadSelection(); });
window.addEventListener('storage', event => {
  if (event.key === favKey) reloadSelection();
  if (event.key === storageKey) { bag = readBag(); renderBag(); }
});

const select = (selector) => document.querySelector(selector);
const money = new Intl.NumberFormat('ru-RU', {
  style: 'currency', currency: 'RUB', minimumFractionDigits: 0, maximumFractionDigits: 2,
});
const storageKey = 'siren-cart-v1';
const pageParams = new URLSearchParams(location.search);
const previewVersion = '10';
let category = 'Все';
let bag = readBag();

function readBag() {
  const result = {};
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    for (const { id } of products) {
      if (Number.isSafeInteger(saved?.[id]) && saved[id] > 0) result[id] = saved[id];
    }
  } catch { /* Корзина доступна и без локального хранения. */ }
  return result;
}

function node(tag, text, className) {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  return element;
}

function change(item, amount) {
  const count = (bag[item.id] || 0) + amount;
  if (count > 0) bag[item.id] = count;
  else delete bag[item.id];
  try { localStorage.setItem(storageKey, JSON.stringify(bag)); } catch {}
  renderBag();
}

function renderBag() {
  const lines = select('#lines');
  lines.replaceChildren();
  let sum = 0;
  let units = 0;
  for (const item of products) {
    const count = bag[item.id];
    if (!count) continue;
    sum += count * item.price;
    units += count;
    const row = node('div', '', 'line');
    row.append(node('strong', [item.brand, item.name, item.unit].filter(Boolean).join(' · ')),
      node('p', count + ' × ' + money.format(item.price)));
    for (const delta of [-1, 1]) {
      const button = node('button', delta < 0 ? '−' : '+');
      button.setAttribute('aria-label', (delta < 0 ? 'Убрать одну позицию ' : 'Добавить одну позицию ') + item.name);
      button.onclick = () => {
        change(item, delta);
        const next = [...lines.querySelectorAll('button')].find(el => el.ariaLabel === button.ariaLabel);
        (next || select('.close')).focus();
      };
      row.append(button);
    }
    lines.append(row);
  }
  if (!units) lines.append(node('p', 'Корзина пока пуста.'));
  select('#quantity').textContent = units;
  select('#total').textContent = units ? 'Итого ' + money.format(sum) : '';
}

function addButton(item, label = 'В корзину') {
  const button = node('button', label, 'cta');
  button.type = 'button';
  button.setAttribute('aria-label', label + ': ' + item.brand + ' ' + item.name);
  button.onclick = () => change(item, 1);
  return button;
}

function productPhoto(item, expanded = false) {
  const photo = node('div', '', 'card-photo');
  const image = new Image();
  image.loading = expanded ? 'eager' : 'lazy';
  image.decoding = 'async';
  image.alt = expanded ? 'Флакон ' + item.brand + ' ' + item.name : '';
  image.src = item.image;
  image.dataset.tone = item.photoTone || '';
  photo.append(image);
  return photo;
}

function catalogParams(query, filter) {
  const params = new URLSearchParams({ v: previewVersion });
  if (query) params.set('q', query);
  if (filter && filter !== 'Все') params.set('category', filter);
  return params;
}

function selectCategory(requested) {
  const buttons = [...select('#filters').querySelectorAll('button')];
  category = buttons.find(button => button.textContent === requested)?.textContent || 'Все';
  for (const button of buttons) button.setAttribute('aria-pressed', button.textContent === category);
}

function searchText(value) {
  return value.toLocaleLowerCase('ru').replace(/['’]/g, '');
}

function renderCatalog() {
  const query = select('#query').value.trim();
  const context = catalogParams(query, category);
  const words = searchText(query).split(/\s+/).filter(Boolean);
  const items = products.filter(item => {
    const name = searchText(item.brand + ' ' + item.name);
    return (category === 'Все' || category === item.category) && words.every(word => name.includes(word));
  });
  select('#products').replaceChildren();
  const status = select('#status');
  status.hidden = items.length > 0;
  status.textContent = query ? 'Ничего не найдено. Попробуйте другое название.'
    : category === 'Все' ? 'Готовим каталог магазина.' : 'Готовим раздел «' + category + '».';
  for (const item of items) {
    const card = node('article', '', 'card');
    card.id = 'product-' + item.id;
    const title = node('h3', item.name);
    const brand = node('small', item.brand, 'card-brand');
    let heading = card;
    if (item.category === 'Парфюмерия') {
      const link = node('a', '', 'card-link');
      const params = new URLSearchParams(context);
      params.set('id', item.id);
      link.href = 'aroma.html?' + params;
      link.addEventListener('click', () => history.replaceState(history.state, '', '?' + context + location.hash));
      card.append(link);
      heading = link;
    }
    if (item.image) heading.append(productPhoto(item));
    heading.append(brand, title);
    const price = node('p', '', 'card-price');
    price.append(node('strong', money.format(item.price)), node('span', ' / ' + item.unit));
    card.append(price, addButton(item));
    select('#products').append(card);
  }
}

function renderAroma() {
  const item = products.find(product => product.id === pageParams.get('id'));
  const profile = item && aromaProfiles[item.id];
  if (!profile) {
    select('#aroma-missing').hidden = false;
    return;
  }
  const context = catalogParams(pageParams.get('q'), pageParams.get('category'));
  const back = select('#aroma-back');
  if (pageParams.get('from') === 'winter') {
    context.set('pick', item.id);
    back.href = './?' + context;
    back.lastChild.textContent = ' К зимней подборке';
  } else {
    back.href = 'catalog.html?' + context + '#product-' + item.id;
  }
  document.title = item.brand + ' ' + item.name + ' — Сирень';
  select('#aroma-brand').textContent = item.brand;
  select('#aroma-name').textContent = item.name;
  select('#aroma-photo').append(productPhoto(item, true));
  select('#aroma-description').textContent = profile.description;
  select('#aroma-country').textContent = aromaCountries[item.brand] || 'Уточняйте в магазине';
  select('#aroma-concentration').textContent = profile.concentration || 'Парфюмерная вода (Eau de Parfum)';
  select('#aroma-volume').textContent = item.unit;
  select('#aroma-price').textContent = money.format(item.price);
  select('#aroma-actions').append(addButton(item, 'Добавить ' + item.unit + ' в корзину'));
  const [top, heart, base] = profile.notes;
  select('#aroma-top').textContent = top;
  select('#aroma-heart').textContent = heart;
  select('#aroma-base').textContent = base;
  select('#aroma-detail').hidden = false;
}

if (select('#products')) {
  select('#query').value = pageParams.get('q') || '';
  selectCategory(pageParams.get('category'));
  select('#filters').onclick = event => {
    const button = event.target.closest('button');
    if (!button) return;
    selectCategory(button.textContent);
    renderCatalog();
  };
  select('#query').oninput = renderCatalog;
  renderCatalog();
  if (location.hash.startsWith('#product-')) {
    const card = document.getElementById(location.hash.slice(1));
    requestAnimationFrame(() => (card || select('#catalog')).scrollIntoView());
  }
}
if (select('#aroma-detail')) renderAroma();
if (select('#winter') && (location.hash === '#catalog' || location.hash.startsWith('#product-'))) {
  location.replace('catalog.html?' + catalogParams(pageParams.get('q'), pageParams.get('category')) + location.hash);
}
select('#bag').onclick = () => select('#cart').showModal();
renderBag();
window.addEventListener('pageshow', event => {
  if (!event.persisted) return;
  bag = readBag();
  renderBag();
});

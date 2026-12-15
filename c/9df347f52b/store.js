const select = (selector) => document.querySelector(selector);
const money = new Intl.NumberFormat('ru-RU', {
  style: 'currency', currency: 'RUB', minimumFractionDigits: 0, maximumFractionDigits: 2,
});
const storageKey = 'siren-cart-v1';
const pageParams = new URLSearchParams(location.search);
const previewVersion = '19';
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
    const copy = node('div', '', 'line-info');
    const name = node('a', item.brand + ' · ' + item.name + (isPerfume(item) ? ' · ' + item.unit : ''));
    name.href = productUrl(item);
    copy.append(name, node('p', (!isPerfume(item) ? count + ' шт.' : count + ' × ' + money.format(item.price))
      + ' · ' + money.format(count * item.price)));
    row.append(productPhoto(item), copy);
    const actions = node('div', '', 'line-actions');
    for (const delta of [-1, 1]) {
      const button = node('button', delta < 0 ? '−' : '+');
      button.setAttribute('aria-label', (delta < 0 ? 'Убрать одну позицию ' : 'Добавить одну позицию ') + item.name);
      button.onclick = () => {
        change(item, delta);
        const next = [...lines.querySelectorAll('button')].find(el => el.ariaLabel === button.ariaLabel);
        (next || select('#cart .close')).focus();
      };
      actions.append(button);
    }
    row.append(actions);
    lines.append(row);
  }
  if (!units) lines.append(node('p', 'Корзина пока пуста.'));
  select('#quantity').textContent = units;
  select('#bag').setAttribute('aria-label', 'Корзина ' + units);
  select('#total').textContent = units ? 'Итого ' + money.format(sum) : '';
}

function addButton(item, label = 'В корзину') {
  const button = node('button', label, 'cta');
  button.type = 'button';
  button.setAttribute('aria-label', label + ': ' + item.brand + ' ' + item.name);
  button.onclick = () => {
    change(item, 1);
    button.classList.add('added');
    clearTimeout(button.feedback);
    button.feedback = setTimeout(() => button.classList.remove('added'), 1250);
    if (select('#preview')?.open) select('#preview').close();
    if (select('#comparison')?.open) select('#comparison').close();
    if (select('#notice')) notify(item.name + ' · ' + item.unit + ' в корзине');
  };
  return button;
}

function productUrl(item, context = catalogParams()) {
  const params = new URLSearchParams(context);
  params.set('id', item.id);
  return (isDiffuser(item) ? 'diffuser.html?' : isBeauty(item) ? 'beauty.html?' : 'aroma.html?') + params;
}

function productPhoto(item, expanded = false) {
  const photo = node('div', '', 'card-photo');
  if (isBeauty(item)) photo.dataset.sku = item.id;
  if (isDiffuser(item)) photo.classList.add('reed-photo');
  const image = new Image();
  image.loading = expanded ? 'eager' : 'lazy';
  image.decoding = 'async';
  image.alt = expanded ? (isBeauty(item) ? '' : 'Флакон ') + item.brand + ' ' + item.name : '';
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

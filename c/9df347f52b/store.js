const select = (selector) => document.querySelector(selector);
const money = new Intl.NumberFormat('ru-RU', {
  style: 'currency', currency: 'RUB', minimumFractionDigits: 0, maximumFractionDigits: 2,
});
const storageKey = 'siren-cart-v1';
let category = 'Все';
let bag = {};
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  for (const { id } of products) {
    if (Number.isSafeInteger(saved?.[id]) && saved[id] > 0) bag[id] = saved[id];
  }
} catch { /* Корзина доступна и без локального хранения. */ }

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

function renderCatalog() {
  const query = select('#query').value.trim().toLocaleLowerCase('ru');
  const items = products.filter(item => (category === 'Все' || category === item.category)
    && [item.brand, item.name].join(' ').toLocaleLowerCase('ru').includes(query));
  select('#products').replaceChildren();
  const status = select('#status');
  status.hidden = items.length > 0;
  status.textContent = query ? 'Ничего не найдено. Попробуйте другое название.'
    : category === 'Все' ? 'Готовим каталог магазина.' : 'Готовим раздел «' + category + '».';
  for (const item of items) {
    const card = node('article', '', 'card');
    if (item.image) {
      const photo = node('div', '', 'card-photo');
      const image = new Image();
      image.loading = 'lazy';
      image.decoding = 'async';
      image.alt = '';
      image.src = item.image;
      image.dataset.tone = item.photoTone || '';
      photo.append(image);
      card.append(photo);
    }
    const button = node('button', 'В корзину', 'cta');
    button.type = 'button';
    button.setAttribute('aria-label', 'В корзину: ' + item.brand + ' ' + item.name);
    button.onclick = () => change(item, 1);
    const price = node('p', '', 'card-price');
    price.append(node('strong', money.format(item.price)), node('span', ' / ' + item.unit));
    card.append(node('small', item.brand, 'card-brand'), node('h3', item.name), price, button);
    select('#products').append(card);
  }
}

select('#filters').onclick = event => {
  const button = event.target.closest('button');
  if (!button) return;
  category = button.textContent;
  for (const other of select('#filters').children) other.setAttribute('aria-pressed', other === button);
  renderCatalog();
};
select('#query').oninput = renderCatalog;
select('#bag').onclick = () => select('#cart').showModal();
renderCatalog();
renderBag();

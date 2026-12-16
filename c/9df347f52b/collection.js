// Общий словарь каталога и пирамиды. Не смешиваем розу с розовым перцем.
const illustrated = ['Роза', 'Вишня', 'Бергамот', 'Ваниль', 'Сандал', 'Фиалка', 'Жасмин', 'Табак', 'Какао'];
const aliases = {
  'тилия тилиа': 'marc-antoine-barrois-tilia',
  'ганимед ганимеде': 'marc-antoine-barrois-ganymede',
  'авентус': 'creed-aventus',
  'гайденс гайдэнс': 'amouage-guidance',
  'блю талисман': 'ex-nihilo-blue-talisman',
  'флер наркотик': 'ex-nihilo-fleur-narcotique',
  'имаджинейшн имэджинейшн': 'louis-vuitton-imagination',
  'пасифик чилл чил': 'louis-vuitton-pacific-chill',
  'омбр номад': 'louis-vuitton-ombre-nomade',
  'афтернун свим': 'louis-vuitton-afternoon-swim',
  'бакара баккара руж': 'maison-francis-kurkdjian-baccarat-rouge-540',
  'манго скин': 'vilhelm-parfumerie-mango-skin',
  'лост черри потерянная вишня': 'tom-ford-lost-cherry',
  'биттер пич горький персик': 'tom-ford-bitter-peach',
  'мегамаре': 'orto-parisi-megamare',
  'кирке': 'tiziana-terenzi-kirke',
  'бианко латте бьянко': 'giardini-di-toscana-bianco-latte',
  'джипси вотер': 'byredo-gypsy-water',
  'бланш': 'byredo-blanche-absolu-de-parfum',
  'валайя валая': 'parfums-de-marly-valaya',
  'тулум': 'osmassino-tulum',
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
const houses = {
  'Marc-Antoine Barrois': 'марк антуан барруа марк антони баруа',
  'Hormone Paris': 'гормон хормон париж',
  'Creed': 'крид',
  'Amouage': 'амуаж амуадж',
  'Genyum': 'гениум женюм',
  'Ex Nihilo': 'экс нихило экснихило',
  'Louis Vuitton': 'луи виттон вьютон витон вюиттон лв lv',
  'Simone Andreoli': 'симон андреоли',
  'LM Parfums': 'лорен маззон лоран маццоне',
  'Initio Parfums Privés': 'иницио инитио',
  'Memo Paris': 'мемо париж',
  'Les Liquides Imaginaires': 'ликвид имажинер',
  'Kajal': 'каджал кажал',
  'Maison Francis Kurkdjian': 'мезон франсис куркджан куркжян киркджан mfk',
  'Vilhelm Parfumerie': 'вильгельм вильхельм вилхельм',
  'Max Philip': 'макс филипп',
  'Juliette Has a Gun': 'джульетта джульет хэз э ган',
  'Arabesque Perfumes': 'арабеск',
  'Les Sœurs de Noé': 'ле сёр де ноэ',
  'Jo Malone London': 'джо малон малоне',
  'Yves Saint Laurent': 'ив сен лоран ysl',
  'Bvlgari': 'булгари bulgari',
  'Tom Ford': 'том форд',
  'Nasomatto': 'насоматто назоматто',
  'Orto Parisi': 'орто паризи париси',
  'Essential Parfums': 'эссеншиал эссеншл парфюм',
  'Montale': 'монталь',
  'Mancera': 'мансера манцера',
  'Nishane': 'нишане',
  'Orlov Paris': 'орлов',
  'Gritti': 'гритти',
  'Xerjoff': 'ксерджофф зерджофф',
  'Rosendo Mateu': 'росендо матеу',
  'La Sultane de Saba': 'ла султан де саба',
  'Tiziana Terenzi': 'тициана теренци тициано тизиана терензи',
  'RudRoss': 'рудросс',
  'Thomas Kosmala': 'томас космала',
  'Parle Moi de Parfum': 'парль муа де парфюм',
  'Sospiro': 'соспиро',
  'Maison Crivelli': 'мезон кривелли',
  'Zadig & Voltaire': 'задиг вольтер',
  'Zarkoperfume': 'зарко парфюм заркопарфюм',
  'Chanel': 'шанель',
  'Dior': 'диор',
  'Atelier Cologne': 'ателье колонь',
  'Afnan': 'афнан',
  'La Parfum Galleria': 'ла парфюм галерея',
  'Maison Alhambra': 'мейсон мезон альхамбра',
  'Trussardi': 'труссарди',
  'Dolce & Gabbana': 'дольче габбана габана dg',
  'Hermès': 'эрмес гермес',
  'Atkinsons': 'аткинсонс',
  'Acqua di Parma': 'аква ди парма',
  'Ajmal': 'аджмал ажмал',
  'Ormonde Jayne': 'ормонд джейн',
  'Roja Parfums': 'рожа роджа дав',
  'Clive Christian': 'клайв кристиан',
  'Kilian Paris': 'килиан киллиан by kilian',
  'Guerlain': 'герлен',
  'Victoria Beckham': 'виктория бекхэм',
  'Celine': 'селин',
  'Carolina Herrera': 'каролина эррера херрера',
  'What We Do Is Secret': 'э лаб он файр a lab on fire',
  'BORNTOSTANDOUT': 'борн ту стенд аут bts o',
  'Giardini di Toscana': 'джардини ди тоскана',
  'The House of Oud': 'хаус оф уд thoo',
  'Escentric Molecules': 'эксцентрик молекула молекулы эсцентрик',
  'Byredo': 'байредо байреду биредо',
  'Le Labo': 'ле лабо',
  'Frédéric Malle': 'фредерик маль малль',
  'Van Cleef & Arpels': 'ван клиф арпельс',
  'Parfums de Marly': 'парфюм де марли парфам pdm',
  'Parfum Atelier': 'парфюм ателье',
  'Chloé': 'хлое хлоя',
  'Chopard': 'шопард',
  'Brunello Cucinelli': 'брунелло кучинелли',
  'Matière Première': 'матьер премьер матери премьере',
  'Attar Collection': 'аттар коллекшн коллекция',
  'Nectar Olfactif': 'нектар ольфактиф',
  'Ella K': 'элла к',
  'ByBozo': 'бай бозо байбозо',
  'Osmassino': 'осмассино',
  HFC: 'эйч эф си хфс', 'Dries Van Noten': 'дрис ван нотен', 'Boadicea the Victorious': 'боадицея боудика боадичея викториус' };
const normalize = text => text.toLowerCase().replace(/ё/g, 'е').replace(/œ/g, 'oe')
  .normalize('NFD').replace(/[\u0300-\u036f'’]/g, '').replace(/[-&+.,!°º№/]/g, ' ');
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
  if (isDiffuser(item)) {
    const search = normalize([item.brand, item.name, item.type, 'для дома диффузоры', item.family,
      item.alias, item.origin, item.size, ...item.notes, ...item.rooms].join(' '));
    library.set(item.id, {...item, search, signature:item.notes.slice(0,3)});
    continue;
  }
  if (isBeauty(item)) {
    const search = normalize([item.brand, item.name, item.type, item.group, item.effect, item.alias,
      item.company, item.origin, item.keyIngredients].join(' '));
    library.set(item.id, { ...item, notes: [], search });
    continue;
  }
  const profile = aromaProfiles[item.id];
  const groups = profile.notes.map(line => line.split(', '));
  const levels = groups.length === 3 ? groups : [];
  const raw = groups.flat();
  const notes = [...new Set(raw.map(noteName))];
  const signature = levels.map(group => group.find(n => illustrated.includes(noteName(n))) || group[0]);
  if (item.id === 'boadicea-the-victorious-bodacious') signature.splice(0, 3, 'Вишня', 'Коньяк', 'Табак');
  if (item.id === 'hfc-devils-intrigue') signature.splice(0, 3, 'Белый чай', 'Сандал', 'Ваниль');
  if (!levels.length) signature.push(...notes.slice(0, 3));
  const alias = Object.keys(aliases).find(key => aliases[key] === item.id);
  const search = normalize([item.brand, houses[item.brand], item.name, alias, profile.family,
    profile.year, profile.perfumer, profile.season, profile.country, profile.concentration, ...raw, ...notes].join(' '));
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
  const link = node('a', isBeauty(item) ? 'Состав и применение →' : 'Все ноты и описание →', 'more');
  link.href = href;
  if (isPerfume(item) && !profile.levels.length) link.textContent = 'Подробнее об аромате →';
  if (isDiffuser(item)) {
    link.textContent = 'Ноты и размещение →';
    info.append(node('p', item.type + ' · ' + item.origin));
  }
  info.append(node('small', item.brand), title);
  if (isBeauty(item)) info.append(node('p', item.type + ' · ' + item.effect),
    node('p', item.company + ' · ' + item.origin + (item.brandOnly ? ' (страна бренда)' : '')));
  info.append(node('p', profile.description), link, purchase(item));
  select('#quick-body').replaceChildren(productPhoto(item, true), info, favorite(item));
  refreshSaved();
  panel.showModal();
  panel.scrollTop = 0;
}
function cardFor(item, context = catalogParams(), main = false) {
  const card = node('article', '', 'card');
  if (main) card.id = 'product-' + item.id;
  const link = node('a', '', 'card-link');
  link.href = productUrl(item, context);
  const profile = library.get(item.id);
  link.append(productPhoto(item), node('small', item.brand, 'card-brand'), node('h3', item.name),
    node('p', isBeauty(item) ? item.type : (item.edition ? item.edition + ' · ' : '') + (profile.signature.map(noteName).join(' · ') || 'На распив'), 'card-notes'));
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
  const foundations = items.every(item => item.group === 'Тон');
  table.classList.toggle('foundations', items.length === 2);
  select('#compare-title').textContent = foundations ? 'Тональные основы' : 'Сравнение';
  const rows = [
    ['Товар', item => item.name], ['Бренд', item => item.brand],
    ['Цена', item => money.format(item.price) + ' / ' + item.unit]
  ];
  if (items.some(item => !isPerfume(item))) {
    if (!foundations) rows.push(['Тип', item => item.type || 'Парфюмерия']);
    rows.push(['Объём', item => isPerfume(item) ? item.unit : item.size || 'Уточните в магазине']);
  }
  if (items.some(isDiffuser)) {
    rows.push(['Характер', item => item.family || '—'], ['Ноты диффузора', item => item.notes?.join(', ') || '—'],
      ['Комнаты', item => item.rooms?.join(', ') || '—']);
  }
  if (items.some(isBeauty)) {
    rows.push(['Эффект', item => item.effect || '—'],
      ['Компания', item => item.company || '—'], ['В составе', item => item.keyIngredients || '—']);
    if (foundations) rows.push(['Покрытие', () => 'Среднее, можно наслаивать'], ['Особенности', item => item.description]);
  }
  if (items.some(isPerfume)) {
    for (const [label,key] of [['Семейство','family'],['Концентрация','concentration'],['Год выпуска','year'],
      ['Парфюмер','perfumer'],['Сезон','season'],['Стойкость (оценка)','wear'],['Шлейф (оценка)','trail']]) {
      if (items.some(item => aromaProfiles[item.id]?.[key])) rows.push([label, item => aromaProfiles[item.id]?.[key] || '—']);
    }
    const notes = item => aromaProfiles[item.id]?.notes;
    if (items.some(item => notes(item)?.length === 1)) {
      rows.push(['Композиция', item => notes(item)?.length === 1 ? notes(item)[0] : '—']);
    }
    if (items.some(item => notes(item)?.length === 3)) {
      ['Верхние ноты','Сердце','База'].forEach((label,i) =>
        rows.push([label, item => notes(item)?.length === 3 ? notes(item)[i] : '—']));
    }
  }
  rows.push(['Страна', item => {
    const data = aromaProfiles[item.id] || item;
    return (data.country || data.origin) + (data.brandOnly ? ' (бренд)' : isPerfume(item) && !data.production ? ' (по каталогу)' : '');
  }]);
  rows.push(['Выбрать', item => addButton(item)]);
  for (const [label, value] of rows) {
    const row = table.insertRow();
    const heading = node('th', label);
    heading.scope = 'row';
    row.append(heading);
    for (const item of items) {
      const cell = row.insertCell();
      if (label === 'Товар') {
        const link = node('a', value(item));
        link.href = productUrl(item, catalog ? catalogState() : catalogParams('', item.category));
        link.prepend(productPhoto(item));
        cell.append(link);
      } else cell.append(value(item));
    }
  }
  select('#compare-body').replaceChildren(table);
  select('#comparison').showModal();
}
const toneCompare = select('.tone-compare');
if (toneCompare) toneCompare.onclick = () => compare(cosmetics.filter(item => item.group === 'Тон'));

// Параметры хранятся в ссылке и переживают переход на страницу аромата.
const onlySaved = pageParams.get('saved') === '1';
const options = select('#options');
const query = select('#query');
const sort = select('#sort');
const fields = ['brand', 'note', 'min', 'max', 'mood', 'group', 'room'];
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
  // Остальные ароматы этого настроения участвуют в персональном подборе.
  const edit = mood && [mood.beauty[0], mood.ids[0], mood.home, mood.beauty[1], mood.ids[1]];
  const items = products.filter(item => {
    const profile = library.get(item.id);
    return profile && (!onlySaved || saved.has(item.id)) && (category === 'Все' || category === item.category)
      && (!edit || edit.includes(item.id)) && (!filters.has('group') || filters.get('group') === item.group)
      && (!filters.has('room') || item.rooms?.includes(filters.get('room')))
      && (!brands.length || brands.includes(item.brand)) && (!notes.length || notes.some(n => profile.notes.includes(n)))
      && (!filters.get('min') || item.price >= Number(filters.get('min')))
      && (!filters.get('max') || item.price <= Number(filters.get('max')))
      && words.every(word => profile.search.includes(word));
  });
  const featured = edit || ['dries-van-noten-soie-malaquais','prada-reveal','amber-sandalwood','hfc-devils-intrigue',
    'charlotte-beautiful-skin','velvet-wood','boadicea-the-victorious-bodacious','hfc-pink-moon',
    'marc-antoine-barrois-ganymede','tom-ford-lost-cherry','creed-aventus','louis-vuitton-imagination',
    'amouage-guidance','ex-nihilo-blue-talisman','parfums-de-marly-valaya','giardini-di-toscana-bianco-latte',
    ...cosmetics.map(item => item.id)];
  const rank = item => featured.includes(item.id) ? featured.indexOf(item.id) : featured.length;
  if (sort.value === 'name') items.sort((a,b) => a.name.localeCompare(b.name));
  else if (sort.value) items.sort((a,b) => (a.price-b.price) * (sort.value === 'asc' ? 1 : -1));
  else items.sort((a,b) => rank(a)-rank(b));
  return items;
}
function plural(count) {
  const forms = category === 'Парфюмерия' ? ['аромат','аромата','ароматов'] : ['товар','товара','товаров'];
  const form = new Intl.PluralRules('ru').select(count);
  return count + ' ' + forms[form === 'one' ? 0 : form === 'few' ? 1 : 2];
}
// Поиск и сортировка работают по всем товарам. Рисуем только открытые порции.
const batchSize = 24;
function renderCards(items, state, initial) {
  const button = select('#more-products');
  const target = initial ? items.findIndex(item => '#product-' + item.id === location.hash) : -1;
  let shown = 0;
  function append(limit) {
    const next = items.slice(shown, limit);
    catalog.append(...next.map(item => cardFor(item, state, true)));
    shown += next.length;
    const remaining = items.length - shown;
    button.hidden = !remaining;
    button.textContent = 'Показать ещё ' + Math.min(batchSize, remaining) + ' · ' + shown + ' из ' + items.length;
    history.replaceState({shown}, '', location.href);
  }
  const visible = initial ? Number(history.state?.shown) || 0 : 0;
  catalog.replaceChildren();
  append(Math.max(batchSize, visible, Math.ceil((target + 1) / batchSize) * batchSize));
  button.onclick = event => {
    const first = shown;
    append(shown + batchSize);
    refreshSaved();
    if (!event.detail) catalog.children[first].querySelector('a').focus({preventScroll:true});
  };
}

function filterOptions(input) {
  const group = input.nextElementSibling;
  const brand = group.id === 'brands';
  const words = normalize(input.value).split(/\s+/).filter(Boolean);
  let count = 0;
  for (const label of group.children) {
    const value = label.firstElementChild.value;
    const text = normalize(value + ' ' + (brand && houses[value] || ''));
    label.hidden = !words.every(word => text.includes(word)) || (category !== 'Все' && !products.some(item =>
      item.category === category && (brand ? item.brand === value : library.get(item.id).notes.includes(value))));
    if (!label.hidden) count++;
  }
  group.nextElementSibling.hidden = Boolean(count);
}

function renderCatalog(initial = false) {
  const state = catalogState();
  const items = matching(active);
  const mood = moods[active.get('mood')];
  const beauty = category === 'Косметика';
  const home = category === 'Диффузоры';
  select('#catalog').classList.toggle('beauty-list', beauty);
  toneCompare.hidden = !beauty || items.filter(item => item.group === 'Тон').length !== 2;
  if (!onlySaved) select('#catalog-title').textContent = mood?.title || (category === 'Все' ? 'Каталог' : category);
  query.placeholder = home ? 'Аромат, комната или бренд' : beauty ? 'Название, бренд или эффект' : 'Название, бренд или нота';
  query.setAttribute('aria-label', 'Поиск по каталогу');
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
  select('#scents').hidden = home || beauty || Boolean(mood);
  select('#rooms').hidden = !home;
  for (const button of select('#rooms').children) {
    button.setAttribute('aria-pressed', (active.get('room') || '') === button.dataset.room);
  }
  select('#beauty-groups').hidden = !beauty;
  select('#notes').closest('fieldset').hidden = beauty;
  select('#price-label').textContent = beauty || home ? 'Цена за штуку, ₽' : category === 'Парфюмерия' ? 'Цена за 5 мл, ₽' : 'Цена, ₽';
  for (const button of select('#beauty-groups').children) {
    button.setAttribute('aria-pressed', (active.get('group') || '') === button.dataset.group);
  }
  status.textContent = onlySaved && !saved.size ? 'Здесь появятся товары, которые вы отметите сердечком.'
    : 'Товары не найдены. Попробуйте снять фильтр или изменить запрос.';
  renderCards(items, state, initial);
  renderRecent(onlySaved || Boolean(query.value || active.size));
  refreshSaved();
}

function renderRecent(hide = false) {
  const recent = select('#recent');
  const currentId = catalog ? null : pageParams.get('id');
  const ids = readIds(seenKey).filter(id => id !== currentId && (category === 'Все' ||
    products.some(item => item.id === id && item.category === category))).slice(0, 4);
  recent.hidden = hide || !ids.length;
  if (recent.hidden) return;
  recent.querySelector('.grid').replaceChildren(...ids.map(id => cardFor(products.find(p => p.id === id))));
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
    if (category === button.textContent) return;
    category = button.textContent;
    active = new URLSearchParams();
    query.value = '';
    renderCatalog();
  };
  const groups = new Set(cosmetics.map(item => item.group));
  for (const room of ['', ...rooms]) {
    const button = node('button', room || 'Все комнаты');
    button.dataset.room = room;
    button.onclick = () => {
      if (room && active.get('room') !== room) active.set('room', room);
      else active.delete('room');
      renderCatalog();
    };
    select('#rooms').append(button);
  }
  for (const group of ['', ...groups]) {
    const button = node('button', group || 'Все средства');
    button.dataset.group = group;
    if (group) {
      const sample = node('span', '', 'texture');
      sample.dataset.sku = cosmetics.find(item => item.group === group).id;
      button.prepend(sample);
    }
    button.onclick = () => {
      if (group && active.get('group') !== group) active.set('group', group);
      else active.delete('group');
      renderCatalog();
    };
    select('#beauty-groups').append(button);
  }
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
    if ((key === 'brand' && brands.has(val)) || (key === 'note' && notes.has(val) && category !== 'Косметика')) active.append(key,val);
    if (['min','max'].includes(key) && /^\d+$/.test(val)) active.set(key,val);
    if (key === 'group' && category === 'Косметика' && groups.has(val)) active.set(key,val);
    if (key === 'room' && category === 'Диффузоры' && rooms.includes(val)) active.set(key,val);
    if (key === 'mood' && Object.hasOwn(moods, val) && !onlySaved && category !== 'Косметика') active.set(key,val);
  }
  function draft() {
    const filters = new URLSearchParams(new FormData(options));
    if (active.has('mood')) filters.set('mood', active.get('mood'));
    if (active.has('group')) filters.set('group', active.get('group'));
    if (active.has('room')) filters.set('room', active.get('room'));
    for (const key of ['min','max']) if (!filters.get(key)) filters.delete(key);
    return filters;
  }
  function updateCount() {
    const filters = draft();
    options.elements.max.min = filters.get('min') || '0';
    select('#apply').textContent = 'Показать · ' + matching(filters).length;
  }
  const searches = options.querySelectorAll('.facet-search');
  for (const input of searches) input.oninput = () => filterOptions(input);
  select('#open-filters').onclick = () => {
    for (const input of options.querySelectorAll('input')) {
      if (input.type === 'checkbox') input.checked = active.getAll(input.name).includes(input.value);
      else input.value = active.get(input.name) || '';
    }
    for (const input of searches) filterOptions(input);
    updateCount();
    select('#refine').showModal();
    select('#refine').scrollTop = 0;
  };
  options.oninput = updateCount;
  options.onreset = () => requestAnimationFrame(() => {
    for (const input of searches) filterOptions(input);
    updateCount();
  });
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

if (catalog) setupCatalog();
function reloadSelection() {
  saved = new Set(readIds(favKey));
  if (catalog) renderCatalog(true);
  else refreshSaved();
}
window.addEventListener('pageshow', event => {
  if (!event.persisted) return;
  if (!catalog) renderRecent();
  reloadSelection();
});
window.addEventListener('storage', event => {
  if (event.key === favKey) reloadSelection();
  if (event.key === seenKey && !catalog) { renderRecent(); refreshSaved(); }
  if (event.key === storageKey) { bag = readBag(); renderBag(); }
});

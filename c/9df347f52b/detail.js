function renderDetail() {
  const item = products.find(product => product.id === pageParams.get('id'));
  const profile = item && library.get(item.id);
  if (!profile || isBeauty(item) !== document.body.classList.contains('beauty-page')
    || isDiffuser(item) !== document.body.classList.contains('diffuser-page')) {
    select('#aroma-missing').hidden = false;
    return;
  }
  saveIds(seenKey, [item.id, ...readIds(seenKey).filter(id => id !== item.id)].slice(0, 5));
  const context = catalogParams(pageParams.get('q'), pageParams.get('category'));
  const back = select('#aroma-back');
  if (isDiffuser(item) && pageParams.get('from') === 'home') {
    back.href = './?v=' + previewVersion + '&reed=' + item.id + '#home-scents';
    back.lastChild.textContent = ' К ароматам для дома';
  } else if (isBeauty(item) && pageParams.get('from') === 'effects') {
    context.set('effect', item.id);
    back.href = './?' + context + '#quiz';
    back.lastChild.textContent = ' К выбору эффекта';
  } else if (isBeauty(item) && pageParams.get('from') === 'showcase') {
    context.set('beauty', item.id);
    back.href = './?' + context + '#cosmetics';
    back.lastChild.textContent = ' К витрине косметики';
  } else if (pageParams.get('from') === 'quiz' && /^[0-3]{5}$/.test(pageParams.get('blend'))) {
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
  actions.append(favorite(item), iconButton('share', 'Поделиться ' + item.name, async () => {
    const url = new URL(productUrl(item), location.href);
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
  renderBottle(item);
  renderPurchase(item);
  select('#aroma-description').textContent = profile.description;
  if (isBeauty(item)) renderBeauty(item);
  else if (isDiffuser(item)) renderDiffuser(item);
  else renderPerfume(item, profile);
  renderRecent();
  select('#aroma-detail').hidden = false;
  refreshSaved();
}

function renderDiffuser(item) {
  select('#reed-type').textContent = item.type + (item.edition ? ' · ' + item.edition : '');
  const facts = [['Страна бренда', item.origin], ['Характер', item.family],
    ['Объём', item.size || 'Уточните в магазине']];
  if (item.size) facts.push(['Срок действия по данным бренда','75–90 дней']);
  for (const [label,value] of facts) {
    const row = node('div');
    row.append(node('dt', label), node('dd', value));
    select('.aroma-facts').append(row);
  }
  select('#placement').textContent = item.place;
  const context = catalogParams('', item.category);
  for (const [key, values] of [['note', item.notes], ['room', item.rooms]]) {
    const target = select('#reed-' + key);
    for (const value of values) {
      const link = node('a',value);
      const state = new URLSearchParams(context);
      state.set(key, value);
      link.href = 'catalog.html?' + state;
      const picture = key === 'note' && illustration(value);
      if (picture) link.prepend(picture);
      target.append(link);
    }
  }
  const score = other => other.notes.filter(n => item.notes.includes(n)).length * 2
    + other.rooms.filter(room => item.rooms.includes(room)).length;
  const related = diffusers.filter(other => other !== item).sort((a,b) => score(b) - score(a));
  for (const product of related.slice(0,4)) select('#related .grid').append(cardFor(product,context));
  select('#related').hidden = false;
}

function renderBeauty(item) {
  toneCompare.hidden = item.group !== 'Тон';
  select('#beauty-type').textContent = item.type;
  select('#beauty-use').textContent = item.use;
  select('#beauty-tip').textContent = item.tip;
  select('.beauty-guide .texture').dataset.sku = item.id;
  const facts = [['Эффект', item.effect]];
  if (item.size) facts.push(['Объём', item.size]);
  facts.push([item.manufacturer ? 'Производитель' : 'Компания бренда', item.company]);
  if (item.brandOnly) facts.push(['Страна бренда', item.origin]);
  facts.push([item.manufacturer ? 'Страна производства' : 'Производитель и страна выпуска',
    item.brandOnly ? 'Уточните на упаковке' : item.origin]);
  select('#key-ingredients').textContent = item.keyIngredients + '.';
  select('#ingredients').textContent = formulas[item.id];
  select('#pigments').hidden = !formulas[item.id].includes('±');
  for (const [title,value] of facts) {
    const row = node('div');
    row.append(node('dt', title), node('dd', value));
    select('.aroma-facts').append(row);
  }
  const note = ['Волосы','Тело'].includes(item.group)
    ? item.size ? '' : ' Вес упаковки уточните в магазине.'
    : ' Доступные оттенки уточните в магазине.';
  select('.aroma-caption').textContent = 'Цена за 1 шт. — ' + money.format(item.price) + '.' + note;
  const related = cosmetics.filter(p => p !== item)
    .sort((a,b) => Number(b.id === item.pair) - Number(a.id === item.pair));
  const context = catalogParams('', 'Косметика');
  for (const product of related.slice(0,4)) select('#related .grid').append(cardFor(product,context));
  select('#related').hidden = false;
}

function addFact(list, label, value) {
  if (!value) return;
  const row = node('div');
  const detail = node('dd');
  detail.append(value);
  row.append(node('dt', label), detail);
  list.append(row);
}

function renderPerfume(item, profile) {
  if (profile.levels.length) renderNotes(profile);
  else {
    select('#notes-title').textContent = 'Композиция';
    const list = select('.note-list');
    list.classList.add('linear');
    list.replaceChildren();
    const links = document.createDocumentFragment();
    aromaProfiles[item.id].notes[0].split(', ').forEach((note,i) => {
      if (i) links.append(', ');
      links.append(noteLink(note));
    });
    addFact(list, 'Основные ноты', links);
    for (const note of profile.signature) select('#signature').append(noteLink(note));
  }
  const facts = select('.aroma-facts');
  const brand = node('a', item.brand + ' →', 'scent-link');
  brand.href = 'catalog.html?' + new URLSearchParams({v:previewVersion, category:item.category, brand:item.brand});
  addFact(facts, 'Бренд', brand);
  addFact(facts, 'Семейство', profile.family);
  addFact(facts, 'Концентрация', profile.concentration);
  addFact(facts, profile.production ? 'Страна производства' : profile.brandOnly ? 'Страна бренда' : 'Страна по каталогу', profile.country);
  addFact(facts, 'Год выпуска', profile.year);
  addFact(facts, 'Парфюмер', profile.perfumer);
  renderCharacter(item, profile);
  if (profile.scento) {
    const source = node('small', 'Данные о нотах из каталога ');
    const link = node('a', 'Scento');
    link.href = 'https://github.com/Scento-com/perfume-dataset';
    const license = node('a', 'CC BY 4.0');
    license.href = 'https://creativecommons.org/licenses/by/4.0/';
    link.rel = license.rel = 'noreferrer';
    source.append(link, ' (', license, ') переведены и сокращены.');
    select('#aroma-detail').append(source);
  }
  const others = products.filter(p => p !== item && isPerfume(p));
  const similar = others.map(p => ({
    product: p, common: library.get(p.id).notes.filter(n => profile.notes.includes(n))
  })).filter(p => p.common.length).sort((a,b) => b.common.length - a.common.length).slice(0,4);
  for (const {product,common} of similar) {
    const card = cardFor(product);
    card.querySelector('.card-notes').textContent = common.slice(0,3).join(' · ');
    select('#related .grid').append(card);
  }
  if (!similar.length) {
    const sameBrand = others.filter(p => p.brand === item.brand);
    const picks = sameBrand.length ? sameBrand : others.sort((a,b) =>
      Math.abs(a.price-item.price) - Math.abs(b.price-item.price));
    select('#related h2').textContent = sameBrand.length ? 'Ещё от ' + item.brand : 'В том же ценовом диапазоне';
    for (const product of picks.slice(0,4)) select('#related .grid').append(cardFor(product));
  }
  select('#related').hidden = !select('#related .grid').childElementCount;
}

// Редакторская шкала от 1 до 5. Сладость, свежесть, насыщенность и повод.
const impressions = {
  'hfc-musk-flower': [2,3,3,'Весной днём, когда хочется прохлады ревеня и мягкого мускуса.'],
  'hfc-devils-intrigue': [3,3,3,'Зимним днём. Белый чай оттеняет сливочное тепло рисового молока.'],
  'hfc-chic-blossom': [2,4,3,'Весенним утром, если нравится жасмин с кислинкой лимонной цедры.'],
  'hfc-pink-moon': [3,4,3,'В начале весны, от утреннего кофе до вечерней прогулки.'],
  'hfc-wear-love': [4,2,3,'Весенним вечером, когда хочется ягод, розы и мягкой ванили.'],
  'hfc-sweet-spoiled': [4,1,5,'Для прохладного осеннего вечера. Ром согревает, полынь оттеняет сладость.'],
  'hfc-dazzling-girls': [3,4,2,'Летним днём. Морская соль подчёркивает сочность спелого абрикоса.'],
  'hfc-i-wanna-be-loved-by-you': [4,2,4,'Прохладным вечером в конце лета, когда хочется сочных ягод с дымной нотой.'],
  'hfc-wrap-in-dreams': [5,1,4,'Зимним вечером, если любите вишню и сухофрукты в тёплом роме.'],
  'hfc-or-noir': [1,4,4,'Осенним днём. За свежим лаймом чувствуются сухой кедр и кожа.'],
  'dries-van-noten-soie-malaquais': [4,2,4,'В морозный вечер, когда хочется тепла каштана и горького какао.'],
  'dries-van-noten-fleur-du-mal': [3,3,3,'Вечером в начале осени, когда персиковая сладость особенно хороша в паре с замшей.'],
  'dries-van-noten-velvet-violet': [2,3,3,'Прохладным осенним утром, если любите зелёные и ореховые оттенки.'],
  'dries-van-noten-vanille-camouflage': [4,3,4,'Зимним днём, когда хочется ванили с прохладной хвойной нотой.'],
  'dries-van-noten-havana-gold': [3,2,5,'Для позднего осеннего вечера. Корица подчёркивает сухое тепло табака.'],
  'dries-van-noten-rosa-carnivora': [1,3,4,'Осенним вечером, если в розе вам ближе пряность и зелень.'],
  'boadicea-the-victorious-heroine': [3,4,3,'Весенним днём, под лёгкий шарф и прохладу цветущего сада.'],
  'boadicea-the-victorious-bodacious': [4,1,5,'На зимний вечер. Вишня, миндаль и коньяк особенно хороши в холод.'],
};

const occasions = {
  'Лето': 'Попробуйте в тёплый день на открытом воздухе.',
  'Весна': 'Для прогулки или встречи за кофе в прохладный день.',
  'Осень': 'Для прохладного дня и долгого вечера в городе.',
  'Зима': 'Для морозного вечера или ужина при свечах.',
  'Круглый год': 'На каждый день, от утренней встречи до прогулки после работы.'
};

function renderCharacter(item, profile) {
  const values = impressions[item.id];
  select('.character').hidden = false;
  select('#occasion').textContent = values?.[3] || occasions[profile.season];
  const wear = select('.wear');
  addFact(wear, 'Сезон', profile.season);
  addFact(wear, 'Стойкость', profile.wear);
  addFact(wear, 'Шлейф', profile.trail);
  if (!profile.wear && !profile.trail) {
    select('.character small').textContent = 'Сезон и повод — наша рекомендация. Чтобы оценить стойкость, вернитесь к аромату на запястье через несколько часов.';
  }
  if (!values) return;
  const traits = select('#character-traits');
  traits.hidden = false;
  ['Сладость', 'Свежесть', 'Насыщенность'].forEach((label,i) => {
    const row = node('div');
    const scale = node('dd', values[i] + ' из 5');
    scale.style.setProperty('--level', values[i] * 20 + '%');
    row.append(node('dt', label), scale);
    traits.append(row);
  });
}

// Дополняем девять фотографий из каталога, не меняя набор его фильтров.
const botanicalNames = [
  'Белый чай','Личи','Уд','Ром','Османтус',
  'Абрикос','Малина','Пачули','Лайм','Кедр',
  'Кожа','Персиковый сок','Замша','Жареный кунжут','Бобы тонка',
  'Аккорд инжира','Мандарин','Ветивер','Розовый перец','Ирис'
];

function hasIllustration(name) {
  return illustrated.includes(name) || botanicalNames.includes(name) || name === 'Лесные ягоды';
}

function illustration(name) {
  if (illustrated.includes(name)) return sample(name);
  const index = botanicalNames.indexOf(name === 'Лесные ягоды' ? 'Малина' : name);
  if (index < 0) return null;
  const image = node('span', '', 'ingredient botanical');
  image.style.backgroundPosition = (index % 5) * 25 + '% ' + Math.floor(index / 5) * 100 / 3 + '%';
  return image;
}

function noteLink(raw) {
  const name = noteName(raw);
  const link = node('a', raw, 'scent-link');
  link.href = 'catalog.html?' + new URLSearchParams({v: previewVersion, note: name});
  link.title = 'Все ароматы с этой нотой';
  return link;
}

function renderNotes(profile) {
  const levels = document.querySelectorAll('.note-list dd');
  profile.levels.forEach((group,i) => {
    const target = levels[i];
    const names = group.map(noteName);
    const signature = noteName(profile.signature[i]);
    const lead = names.includes(signature) && hasIllustration(signature)
      ? signature : names.find(hasIllustration) || names[0];
    const link = noteLink(lead);
    const image = illustration(lead);
    if (image) {
      link.prepend(image);
      const photo = noteLink(lead);
      photo.className = 'note-photo';
      photo.setAttribute('aria-label', 'Ароматы с нотой «' + lead + '»');
      photo.replaceChildren(image.cloneNode());
      target.previousElementSibling.prepend(photo);
    }
    select('#signature').append(link);
    group.forEach((raw,index) => {
      if (index) target.append(', ');
      target.append(noteLink(raw));
    });
  });
}

function renderBottle(item) {
  const photo = productPhoto(item, true);
  photo.querySelector('img').fetchPriority = 'high';
  select('#aroma-photo').prepend(photo);
  const zoom = select('#zoom');
  const alternate = aromaProfiles[item.id]?.alternate;
  if (alternate) {
    const image = photo.querySelector('img');
    const toggle = node('button', 'Другое оформление', 'edition-switch');
    toggle.type = 'button';
    toggle.setAttribute('aria-pressed', 'false');
    toggle.onclick = () => {
      const limited = toggle.getAttribute('aria-pressed') !== 'true';
      toggle.setAttribute('aria-pressed', String(limited));
      image.src = limited ? alternate : item.image;
      image.alt = item.name + (limited ? ' · Олимпия Дзаньоли' : ' · классическое оформление');
      toggle.textContent = limited ? 'Классическое оформление' : 'Другое оформление';
    };
    select('#aroma-photo').append(toggle);
  }
  select('#enlarge').onclick = () => {
    zoom.querySelector('.card-photo')?.remove();
    zoom.append(photo.cloneNode(true));
    zoom.showModal();
  };
  zoom.onclick = event => {
    if (event.target === zoom || event.target.closest('.card-photo')) zoom.close();
  };
}

function renderPurchase(item) {
  let count = 1;
  const submit = select('#aroma-actions .cta');
  const less = select('#less');
  const more = select('#more');
  if (isPerfume(item)) select('#aroma-volume').textContent = item.unit;
  const quantity = () => isPerfume(item) ? count + ' × ' + item.unit : count + ' шт.';
  function update() {
    less.disabled = count === 1;
    select('#portion-count').textContent = quantity();
    const total = money.format(item.price * count);
    select('#aroma-price').textContent = total;
    const amount = count === 1 ? item.unit : quantity();
    submit.setAttribute('aria-label', 'Добавить ' + amount + ' в корзину за ' + total);
  }
  less.onclick = () => { if (count > 1) count--; update(); };
  more.onclick = () => { count++; update(); };
  submit.onclick = () => {
    change(item, count);
    notify(item.name + ' · ' + quantity() + ' в корзине');
    count = 1;
    update();
  };
  update();
}

renderDetail();

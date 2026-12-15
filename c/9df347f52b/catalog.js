// Для распива цена указана за 5 мл.
const products = [
  ["hfc-musk-flower", "HFC", "Musk Flower", 2300],
  ["hfc-devils-intrigue", "HFC", "Devil’s Intrigue", 2250],
  ["hfc-chic-blossom", "HFC", "Chic Blossom", 1500],
  ["hfc-pink-moon", "HFC", "Pink Moon", 2000, "gray"],
  ["hfc-wear-love", "HFC", "Wear Love Everywhere", 1400, "gray"],
  ["hfc-sweet-spoiled", "HFC", "Sweet & Spoiled", 1300],
  ["hfc-dazzling-girls", "HFC", "Dazzling Girls", 2000, "gray"],
  ["hfc-i-wanna-be-loved-by-you", "HFC", "I Wanna Be Loved by You", 1600, "gray"],
  ["hfc-wrap-in-dreams", "HFC", "Wrap Me in Dreams", 1500, "gray"],
  ["hfc-or-noir", "HFC", "Or Noir", 1500, "gray"],
  ["dries-van-noten-soie-malaquais", "Dries Van Noten", "Soie Malaquais", 4500],
  ["dries-van-noten-fleur-du-mal", "Dries Van Noten", "Fleur du Mal", 4500, "warm"],
  ["dries-van-noten-velvet-violet", "Dries Van Noten", "Velvet Violet", 4500],
  ["dries-van-noten-vanille-camouflage", "Dries Van Noten", "Vanille Camouflage", 5000, "warm"],
  ["dries-van-noten-havana-gold", "Dries Van Noten", "Havana Gold", 3500],
  ["dries-van-noten-rosa-carnivora", "Dries Van Noten", "Rosa Carnivora", 3000],
  ["boadicea-the-victorious-heroine", "Boadicea the Victorious", "Heroine", 3500],
  ["boadicea-the-victorious-bodacious", "Boadicea the Victorious", "Bodacious", 2000]
].map(([id, brand, name, price, photoTone = '']) => ({
  id, brand, name, price, photoTone, category: 'Парфюмерия', unit: '5 мл', image: 'products/' + id + '.webp?v=10',
}));

// Цены из подписей магазина за товар. Объём и оттенок не участвуют в расчёте.
const cosmetics = [
  {
    id: 'prada-reveal', brand: 'Prada', name: 'Reveal Skin Optimizing Foundation', price: 9500,
    company: 'Sicos et Cie · L’Oréal', manufacturer: true, origin: 'Франция',
    keyIngredients: 'Ниацинамид, глицерин, витамин Е и отдушка',
    type: 'Тональная основа', group: 'Тон', effect: 'Мягкий матовый финиш', size: '30 мл',
    alias: 'прада ревил тональный крем матовая матирование',
    description: 'Выравнивает тон и смягчает блеск. Покрытие средней плотности можно усилить вторым тонким слоем на отдельных участках.',
    use: 'Начните с небольшого количества в центре лица. Распределите к линии роста волос и вдоль подбородка.',
    tip: 'Если выбираете между двумя основами, у Prada финиш более матовый. Для заметного сияния посмотрите Beautiful Skin.',
    pair: 'charlotte-beautiful-skin'
  },
  {
    id: 'charlotte-beautiful-skin', brand: 'Charlotte Tilbury', name: 'Beautiful Skin Foundation', price: 8980,
    company: 'Charlotte Tilbury Beauty Limited', manufacturer: true, origin: 'Италия',
    keyIngredients: 'Яблочная вода, гиалуронат натрия и масло дамасской розы',
    type: 'Тональная основа', group: 'Тон', effect: 'Естественное сияние', size: '30 мл',
    alias: 'шарлотт шарлот тилбери тильбери бютифул скин увлажнение тональный крем сияющая',
    description: 'Увлажняющая основа со средним покрытием. Оставляет на коже лёгкий блеск, особенно заметный на скулах при дневном свете.',
    use: 'Растушуйте тон от центра лица к краям кистью или подушечками пальцев. Добавляйте понемногу там, где нужно более плотное покрытие.',
    tip: 'Для естественного сияния выбирайте Beautiful Skin. Если хочется приглушить блеск, сравните её с Prada Reveal.',
    pair: 'prada-reveal'
  },
  {
    id: 'rhode-highlight-milk', brand: 'rhode', name: 'Highlight Milk', price: 4900,
    company: 'HRBeauty LLC', origin: 'США', brandOnly: true,
    keyIngredients: 'Глицерин, слюда и керамиды NP, AP и EOP',
    type: 'Молочко-хайлайтер', group: 'Сияние', effect: 'Перламутровое сияние', size: '65 мл',
    alias: 'род роуд роуд хайлайт милк хайлайтер люминайзер сияющий',
    description: 'Жидкий хайлайтер с мелким перламутром. Нанесите тонким слоем на лицо или выделите светом только скулы.',
    use: 'Встряхните флакон. Нанесите немного молочка на кожу после ухода. Для точечного сияния мягко вбейте его пальцами поверх макияжа.',
    tip: 'Начните с одной скулы и поверните лицо к окну. Так проще увидеть блеск под разными углами и решить, нужен ли второй слой.',
    pair: 'charlotte-beautiful-skin'
  },
  {
    id: 'color-wow-dream-coat', brand: 'Color Wow', name: 'Dream Coat Supernatural Spray', price: 2500,
    company: 'Federici Brands LLC', manufacturer: true, origin: 'Канада',
    keyIngredients: 'Полисиликон-29, глицерин, экстракты ромашки и календулы',
    type: 'Спрей для волос', group: 'Волосы', effect: 'Гладкость и блеск', size: '50 мл',
    alias: 'колор вау дрим коат коут укладка пушистость влажность для волос',
    description: 'Спрей для укладки феном помогает сохранить гладкость волос во влажную погоду. Дорожный флакон удобно взять в поездку.',
    use: 'Промокните вымытые волосы полотенцем. Разделите на пряди, равномерно пропитайте каждую спреем и высушите феном, вытягивая щёткой.',
    tip: 'Для разглаживающего эффекта нужны тепло фена и лёгкое натяжение прядей. Сушите их по очереди до полного высыхания.'
  },
  {
    id: 'tarte-cc', brand: 'tarte', name: 'Colored Clay CC Undereye Corrector', price: 3100,
    company: 'Tarte, Inc.', manufacturer: true, origin: 'США', brandOnly: true,
    keyIngredients: 'Касторовое масло, каолин, кофеин и сквалан',
    type: 'Корректор под глаза', group: 'Коррекция', effect: 'Цветокоррекция',
    alias: 'тарт тарте си си корректор консилер темные круги под глаза',
    description: 'Кремовый корректор с плотным покрытием помогает сделать менее заметными тёмные круги под глазами. В компактном футляре есть зеркало.',
    use: 'Наберите немного средства на палец или маленькую кисть. Точечно нанесите на затемнённые участки и аккуратно растушуйте границу.',
    tip: 'Проверяйте оттенок под глазами при дневном свете. Для цветокоррекции важно, как пигмент выглядит на коже под привычным тоном.',
    pair: 'prada-reveal'
  },
  {
    id: 'bum-bum-scrub', brand: 'Sol de Janeiro', name: 'Bum Bum Body Scrub', price: 1400,
    company: 'Sol de Janeiro USA, Inc.', manufacturer: true, origin: 'США',
    keyIngredients: 'Сахар, кокосовое масло, порошок семян купуасу и экстракт гуараны',
    type: 'Скраб для тела', group: 'Тело', effect: 'Отшелушивание',
    alias: 'сол соль де жанейро джанейро бум бам скраб сахарный фисташка ваниль для тела',
    description: 'Сахарный скраб с измельчёнными семенами купуасу. У него зернистая кремовая текстура и тёплый аромат фисташки и ванили.',
    use: 'Нанесите на влажную кожу тела, мягко помассируйте круговыми движениями и смойте водой.',
    tip: 'Сначала разотрите немного скраба во влажных ладонях. Так его легче распределить по коже без сильного нажима.'
  }
].map(item => ({ ...item, category: 'Косметика', unit: '1 шт.', image: 'products/' + item.id + '.webp' }));
products.push(...cosmetics);
const isBeauty = item => item.category === 'Косметика';

// Направления и комнаты — подборки магазина. Объём Teatro уточняется по партии.
const rooms = ['Гостиная','Спальня','Столовая','Кабинет','Прихожая'];
const diffusers = [
  {
    id:'amber-sandalwood', name:'Amber & Sandalwood', family:'Древесный',
    rooms:['Гостиная','Спальня','Кабинет'], alias:'амбер амбра сандал сандалвуд',
    notes:['Амбра','Сандал','Кедр','Бергамот'],
    description:'Сначала чувствуется прохлада бергамота. Сухой кедр оттеняет молочную мягкость сандала, а амбра придаёт композиции тёплое, обволакивающее звучание.',
    place:'В гостиной рядом с креслом для чтения. Для спальни начните с пары палочек, чтобы сандал оставался едва заметным.'
  },
  {
    id:'velvet-wood', name:'Velvet Wood', family:'Древесный',
    rooms:['Гостиная','Кабинет','Прихожая'], alias:'вельвет велвет вуд древесина',
    notes:['Пряности','Табак','Ваниль'],
    description:'Тёплые специи и чуть терпкий табачный лист. Ваниль смягчает сухие древесные оттенки и оставляет лёгкую сладость.',
    place:'В кабинете с деревянной мебелью или в прихожей, где пряные ноты будут встречать вас с порога.'
  },
  {
    id:'bianco-divino', name:'Bianco Divino', family:'Цветочный',
    rooms:['Спальня','Столовая','Прихожая'], alias:'бианко бьянко дивино шампанское',
    notes:['Виноград','Яблоко','Роза','Лимон','Апельсин','Глициния','Гвоздика','Фиалка','Белый мускус','Бамбук','Сандал'],
    description:'Яблоко и светлый виноград дают эффект пузырьков шампанского. За цитрусами проступают роза и глициния, а белый мускус оставляет ощущение чистоты.',
    place:'В светлой спальне или в прихожей. Если хочется лёгкого цветочного фона, поставьте флакон поодаль от кровати.'
  },
  {
    id:'dolce-vaniglia', name:'Dolce Vaniglia', family:'Гурманский',
    rooms:['Столовая','Гостиная'], alias:'дольче долче ваниль ванилья ванилиа ваниглия',
    notes:['Ваниль','Карамель','Тёмный шоколад','Сахарная пудра','Белый мускус'],
    description:'Поначалу пахнет сахарной пудрой и карамелью. Дальше слышна горчинка тёмного шоколада, а за ней — мягкий аромат цветов ванили.',
    place:'На консоли в столовой или в гостиной, где пьют кофе. В небольшой комнате дайте аромату раскрыться с минимумом палочек.'
  },
  {
    id:'papaia-ibisco', name:'Papaia Ibisco', family:'Фруктовый',
    rooms:['Столовая','Гостиная','Прихожая'], alias:'папайя папая папаиа ибиско гибискус',
    notes:['Папайя','Гибискус','Нектарин','Абрикос','Жасмин','Сандал','Мускус','Ваниль'],
    description:'Сочная папайя и нектарин с лёгкой водной свежестью. Жасмин и гибискус добавляют цветочную ноту, а сандал и ваниль смягчают фруктовую сладость.',
    place:'В просторной столовой или гостиной. Хороший выбор, если хочется добавить яркий фруктовый акцент в общую комнату.'
  },
  {
    id:'joyful', name:'Joyful', family:'Хвойный',
    rooms:['Гостиная','Прихожая','Спальня'], alias:'джойфул джойфуль хвоя ель пихта',
    notes:['Пихта','Апельсин','Имбирь','Бобы тонка','Чёрная смородина','Пачули','Амбра','Ваниль'],
    description:'Цедра сладкого апельсина и имбирь напоминают о зимних праздниках. Затем слышнее становится смола пихты, с оттенками чёрной смородины и тёплой амбры.',
    place:'В прихожей или гостиной. Чтобы в спальне осталась только лёгкая хвойная нота, уменьшите число палочек.'
  },
  {
    id:'tabacco-1815', name:'Tabacco 1815', edition:'10th Anniversary', family:'Пряный',
    rooms:['Кабинет','Гостиная'], alias:'табак табако табакко юбилейный 10th anniversary',
    notes:['Табак','Корица','Ветивер','Гвоздика','Кокос','Ваниль','Амбра'],
    description:'Юбилейное издание флорентийского аромата. За корицей и гвоздикой раскрываются светлый табак, ветивер и кокос. Ваниль и амбра добавляют мягкости.',
    place:'В кабинете или домашней библиотеке. Поставьте флакон в стороне от рабочего стола, чтобы пряные ноты оставались на втором плане.'
  }
].map(item => {
  const spanish = ['amber-sandalwood','velvet-wood'].includes(item.id);
  return { ...item, category:'Диффузоры', type:'Диффузор с палочками', unit:'1 шт.',
    image:'products/' + item.id + '.webp', price:spanish ? 7500 : 5000,
    brand:spanish ? 'Cerería Mollá 1899' : 'Teatro Fragranze Uniche',
    origin:spanish ? 'Испания' : 'Италия', size:spanish ? '250 мл' : '',
    alias:item.alias + (spanish ? ' cereria molla серерия молла моля черерия' : ' театро фрагранзе унике флоренция')
  };
});
products.push(...diffusers);
const isDiffuser = item => item.category === 'Диффузоры';
const isPerfume = item => item.category === 'Парфюмерия';

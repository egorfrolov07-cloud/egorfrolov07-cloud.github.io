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

// Редакторские подборки. Один аромат может раскрывать несколько настроений.
const moods = {
  tender: {
    title: 'Нежность', image: 0, caption: 'Сияющий тон и белый чай',
    beauty: ['charlotte-beautiful-skin', 'rhode-highlight-milk'],
    ids: ['hfc-devils-intrigue','hfc-wear-love','boadicea-the-victorious-heroine','hfc-pink-moon','dries-van-noten-fleur-du-mal']
  },
  desire: {
    title: 'Соблазн', image: 1, caption: 'Матовый тон и спелая вишня',
    beauty: ['prada-reveal', 'color-wow-dream-coat'],
    ids: ['boadicea-the-victorious-bodacious','hfc-wrap-in-dreams','hfc-i-wanna-be-loved-by-you','hfc-sweet-spoiled']
  },
  fresh: {
    title: 'Свежесть', image: 2, caption: 'Сияние на скулах и цитрусы',
    beauty: ['rhode-highlight-milk', 'tarte-cc'],
    ids: ['hfc-chic-blossom','hfc-or-noir','hfc-dazzling-girls','boadicea-the-victorious-heroine','hfc-pink-moon']
  },
  cozy: {
    title: 'Уют', image: 3, caption: 'Сахарный скраб и тёплая ваниль',
    beauty: ['bum-bum-scrub', 'charlotte-beautiful-skin'],
    ids: ['dries-van-noten-soie-malaquais','dries-van-noten-vanille-camouflage','hfc-devils-intrigue','hfc-wrap-in-dreams','hfc-sweet-spoiled']
  },
  opulent: {
    title: 'Роскошь', image: 4, caption: 'Гладкие волосы и бархатная замша',
    beauty: ['color-wow-dream-coat', 'prada-reveal'],
    ids: ['dries-van-noten-fleur-du-mal','boadicea-the-victorious-bodacious','dries-van-noten-havana-gold','hfc-musk-flower','hfc-or-noir']
  },
  secret: {
    title: 'Загадочность', image: 5, caption: 'Перламутр и лист фиалки',
    beauty: ['rhode-highlight-milk', 'prada-reveal'],
    ids: ['dries-van-noten-velvet-violet','dries-van-noten-rosa-carnivora','hfc-musk-flower','hfc-i-wanna-be-loved-by-you','hfc-or-noir']
  }
};

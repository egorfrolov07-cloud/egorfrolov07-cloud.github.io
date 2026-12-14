// Редакторские подборки. Один аромат может раскрывать несколько настроений.
const moods = {
  tender: {
    title: 'Нежность', image: 0, caption: 'Лепестки розы и белый чай',
    ids: ['hfc-devils-intrigue','hfc-wear-love','boadicea-the-victorious-heroine','hfc-pink-moon','dries-van-noten-fleur-du-mal']
  },
  desire: {
    title: 'Соблазн', image: 1, caption: 'Спелая вишня и пряный ром',
    ids: ['boadicea-the-victorious-bodacious','hfc-wrap-in-dreams','hfc-i-wanna-be-loved-by-you','hfc-sweet-spoiled']
  },
  fresh: {
    title: 'Свежесть', image: 2, caption: 'Цедра цитрусов и морская соль',
    ids: ['hfc-chic-blossom','hfc-or-noir','hfc-dazzling-girls','boadicea-the-victorious-heroine','hfc-pink-moon']
  },
  cozy: {
    title: 'Уют', image: 3, caption: 'Ваниль, каштан и какао',
    ids: ['dries-van-noten-soie-malaquais','dries-van-noten-vanille-camouflage','hfc-devils-intrigue','hfc-wrap-in-dreams','hfc-sweet-spoiled']
  },
  opulent: {
    title: 'Роскошь', image: 4, caption: 'Бархатная замша и сандал',
    ids: ['dries-van-noten-fleur-du-mal','boadicea-the-victorious-bodacious','dries-van-noten-havana-gold','hfc-musk-flower','hfc-or-noir']
  },
  secret: {
    title: 'Загадочность', image: 5, caption: 'Лист фиалки, пачули и ветивер',
    ids: ['dries-van-noten-velvet-violet','dries-van-noten-rosa-carnivora','hfc-musk-flower','hfc-i-wanna-be-loved-by-you','hfc-or-noir']
  }
};

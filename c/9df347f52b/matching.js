// Варианты настроения и группы нот для пяти шагов теста.
const questions = [
  {
    title: 'Где хочется оказаться?',
    choices: [
      ['В цветущем саду', 'tender'],
      ['На берегу моря', 'fresh'],
      ['В кресле у камина', 'cozy'],
      ['В полумраке джазового бара', 'desire', 'secret', 'opulent']
    ]
  },
  {
    title: 'Что хочется почувствовать сразу?',
    choices: [
      ['Брызги цитрусов', /цитрус|бергамот|лайм|лимон|мандарин|нероли|апельсин/],
      ['Сок ягод и фруктов', /ягод|вишн|малин|смородин|личи|персик|груш|абрикос|слив[ао]|инжир|сухофрукт/],
      ['Прохладу зелени', /чай|фиалк|ревен|полын|шалфей|гальбанум|кипарис|критмум/],
      ['Пряное тепло', /имбирь|кориандр|перец|кардамон|бадьян|гвоздик|ром$|коньяк|миндал/]
    ]
  },
  {
    title: 'Каким вы представляете сердце аромата?',
    choices: [
      ['Свежий букет', /роз[аы]$|пион|жасмин|геран|магноли|камели|цветоч|цветок|жимолость/],
      ['Мягкая пудра', /ирис|пудров|гелиотроп|фиалк|османтус|шёлк/],
      ['Смолы и пряности', /специ|перец|бензоин|корица|бальзам|лабданум|гвоздик|ладанник|табачн/],
      ['Дерево после дождя', /древес|каш[е]мир|кипарис|сандал|ветивер|пачули|кедр|папирус|уд$|мастик/]
    ]
  },
  {
    title: 'Какой след хочется оставить?',
    choices: [
      ['Сладкий, с ванилью или какао', /ванил|какао|каштан|тонка|молоко/],
      ['Мягкий, мускусный', /мускус|амбретта|пудров|гелиотроп|молоко/],
      ['Тёплый, древесный', /сандал|кипарис|ветивер|древес|удов|уд$|пачули|кедр|папирус/],
      ['Глубокий, с дымным оттенком', /дым|табак|табачн|кож|замш|ладан|удов|лабданум|кальян/]
    ]
  },
  {
    title: 'Сколько готовы потратить на 5 мл?',
    choices: [['До 1 500 ₽',1500],['До 2 500 ₽',2500],['До 3 500 ₽',3500],['Без ограничений',Infinity]]
  }
];

function recommendations(answers) {
  const choices = questions.map((question,i) => question.choices[answers[i]]);
  const atmosphere = choices[0].slice(1).map(key => moods[key]);
  const limit = choices[4][1];
  return products.filter(p => p.price <= limit && aromaProfiles[p.id]).map(item => {
    const theme = atmosphere.find(mood => mood.ids.includes(item.id));
    const levels = aromaProfiles[item.id].notes.map(level => level.toLowerCase().split(', '));
    const pyramid = levels.length === 3;
    const allNotes = levels.flat();
    let score = theme ? 3 : 0;
    const matches = [];
    // Совпадение на нужном этапе раскрытия важнее совпадения в другой части пирамиды.
    for (let index = 0; index < 3; index++) {
      const pattern = choices[index+1][1];
      const direct = pyramid && levels[index].find(n => pattern.test(n));
      const match = direct || allNotes.find(n => pattern.test(n));
      if (match) {
        if (!direct && matches.includes(match)) continue;
        score += direct ? 4 : pyramid ? 2 : 3;
        if (!matches.includes(match)) matches.push(match);
      }
    }
    const reason = [];
    if (theme) reason.push('Настроение — «' + theme.title + '».');
    const parts = !pyramid ? ['в композиции'] : ['в начале', 'в сердце', 'в базе'];
    const details = [];
    if (!matches.length) matches.push(...allNotes.slice(0, 2));
    levels.forEach((level, i) => {
      const notes = matches.filter(n => levels.findIndex(group => group.includes(n)) === i);
      if (notes.length) details.push(parts[i] + ' — ' + notes.join(' и '));
    });
    const line = details.join(', ');
    reason.push(line[0].toUpperCase() + line.slice(1) + '.');
    return { item, score, reason: reason.join(' ') };
  }).sort((a,b) => b.score - a.score).slice(0,3);
}

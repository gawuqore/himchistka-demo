/* Данные исполнителя по умолчанию.
   Для каждого клиента создаётся свой файл executors/<имя>.js (python tools/new_demo.py),
   в нём указывается только то, что отличается. Страница открывается так: mascot-calculator.html?c=<имя>
   Цена null — услуга/вид мебели скрывается. */
window.EXECUTOR = {
  demo: false,                 // true — сверху плашка «Пример сайта для …»
  name: '',                    // название: «Химчистка Сергея»
  city: 'Омск',
  cityIn: 'Омске',             // «в …» для заголовка
  headline: 'Химчистка мягкой мебели на дому',
  subline: 'Выберите мебель, ткань и что нужно сделать: персонаж покажет, а цена посчитается сразу.',
  phone: '',                   // +7 900 000-00-00
  whatsapp: '',                // 79000000000 — только цифры
  telegram: '',                // username без @
  hours: '9:00–21:00',
  accent: '#c2451b',           // цвет кнопок; держите тёмным, чтобы белый текст читался
  prices: { sofa2: 2200, sofa3: 2900, corner: 3900, chair: 1200, mattress: 2600, stool: 400 },
  fabrics: { velour: 1, rogozhka: 1, leather: 1.2 },  // коэффициенты к цене
  extras: {                    // type: 'pct' — процент от цены, 'fix' — рублей
    smell: { type: 'pct', v: 0.3 },
    stains: { type: 'fix', v: 500 },
    anti: { type: 'fix', v: 400 },
    protect: { type: 'pct', v: 0.4 },
  },
  travel: 'бесплатно',         // выезд по городу
  minOrder: 1500,              // минимальный заказ, ₽ (0 — нет)
  legal: { owner: '', status: '', inn: '', ogrn: '', email: '' },
};

// Файл клиента вызывает defineExecutor({...}) и меняет только нужные поля.
window.defineExecutor = function (cfg) {
  const merge = (a, b) => {
    for (const k in b) {
      if (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] && typeof a[k] === 'object') merge(a[k], b[k]);
      else a[k] = b[k];
    }
    return a;
  };
  merge(window.EXECUTOR, cfg);
};

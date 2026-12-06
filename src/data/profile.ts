// Все тексты сайта лежат в папке data — чтобы поменять содержание,
// не нужно трогать вёрстку: правишь данные, а компоненты сами всё покажут.

export const profile = {
  name: 'Анна', // видно только поисковикам (в данных JSON-LD), на самом сайте — только ник
  brand: 'anna.dev', // ник-бренд: логотип, заголовок сайта, подвал
  role: 'Фулстек-разработчица',
  city: 'Чита',
  timezone: 'UTC+9',
  photo: '/anna.webp',
  tagline:
    'Создаю интерфейсы, которые хочется трогать, и серверы, которым можно доверять. React, Next.js, Vue, Node.js.',
  github: 'https://github.com/annamariat',
  email: 'Leravalera71288@yandex.ru',
  // Ник в Telegram без «@». Пока пусто — кнопка Telegram не показывается.
  telegram: 'AnnalunaMariaT',
  // Ссылка на профиль в мессенджере MAX (работает в России без VPN). Пока пусто — кнопка не показывается.
  max: 'https://max.ru/u/f9LHodD0cOLRKiOhd4ZGYXF-s0NhbFFvBQH34baGF518IG_-iBSx3A_FGs4',
  // Репозиторий с кодом этого сайта
  sourceCode: 'https://github.com/annamariat/annamariat.github.io',
};

export const about = [
  'По образованию я юрист: окончила ЗабГУ по специальности «таможенное право». Однажды мне стало по-настоящему интересно, как устроен мир программирования изнутри, и это любопытство превратилось в профессию.',
  'Я прошла путь от первой вёрстки до своего React-компонента в виде библиотеки, бэкенда с JWT-авторизацией и сайта для настоящего заказчика. Люблю продумывать архитектуру заранее и рисовать UML-схемы: для меня это творческий процесс.',
  'Юридическое прошлое научило меня внимательности к деталям и требованиям. Поэтому я пишу тесты, проверяю данные на сервере и не оставляю «потом поправлю».',
];

export const stats = [
  { value: '17', label: 'публичных проектов на GitHub' },
  { value: '3', label: 'фреймворка: React, Vue, Next.js' },
  { value: '1', label: 'реальный заказчик — кондитерская из Читы' },
  { value: '69', label: 'автотестов в бэкенде и Vue-проекте' },
];

export const journey = [
  {
    title: 'Юрист',
    text: 'ЗабГУ, таможенное право. Внимательность к деталям, умение читать требования и работать с документами.',
  },
  {
    title: 'Первая вёрстка',
    text: 'HTML и CSS, семантика, адаптивность, анимации. Лендинги «Оно тебе надо», «Закрывающий тег», «Посмотри в окно».',
  },
  {
    title: 'JavaScript и ООП',
    text: 'TypeScript, работа с API, архитектура приложения и UML-схемы: интернет-магазин «Веб-ларёк».',
  },
  {
    title: 'React и Redux',
    text: 'Stellar Burgers: SPA с авторизацией, лентой заказов, тестами Jest и Playwright. Отсюда выросла моя библиотека модальных окон.',
  },
  {
    title: 'Vue',
    text: 'Переписала конструктор бургера на Vue 3 и Pinia, чтобы честно сравнить подходы двух фреймворков.',
  },
  {
    title: 'Бэкенд',
    text: 'Node.js, Express и MongoDB: REST API, JWT с ротацией refresh-токена, роли, защита от перебора паролей.',
  },
  {
    title: 'Первый заказчик',
    text: 'Сайт домашней кондитерской Dessert.Chita на Next.js 16: от идеи и дизайна до автотестов в трёх браузерах.',
  },
];

export const skills = [
  {
    group: 'Фронтенд',
    items: ['React 19', 'Next.js (App Router)', 'Vue 3', 'TypeScript', 'Redux Toolkit', 'Pinia', 'React Router', 'SCSS / CSS Modules', 'SVG-анимации', 'Адаптивная вёрстка', 'Доступность (a11y)'],
  },
  {
    group: 'Бэкенд',
    items: ['Node.js', 'Express', 'MongoDB / Mongoose', 'REST API', 'JWT и refresh-токены', 'bcrypt, helmet, rate-limit', 'Валидация: Joi, zod'],
  },
  {
    group: 'Тесты и качество',
    items: ['Jest', 'Vitest', 'Playwright', 'Testing Library', 'supertest', 'Storybook', 'ESLint, Prettier, Stylelint'],
  },
  {
    group: 'Инструменты',
    items: ['Git и GitHub', 'GitHub Actions', 'Vite', 'Webpack', 'GitHub Pages, Render', 'Figma', 'UML (draw.io)', 'Яндекс Метрика'],
  },
];

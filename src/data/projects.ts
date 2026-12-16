export type Project = {
  id: string;
  title: string;
  kind: string; // «коммерческий», «пет-проект», «своя библиотека»…
  description: string;
  highlights: string[];
  stack: string[];
  image: string; // скриншот первого экрана
  fullImage?: string; // длинный скриншот всей страницы — прокручивается при наведении
  demo?: string;
  code?: string;
  note?: string; // мелкая подпись под ссылками
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: 'dessert-chita',
    title: 'Dessert.Chita',
    kind: 'Реальный заказчик',
    description:
      'Сайт домашней кондитерской из Читы: каталог десертов, конструктор бенто-торта с надписью, корзина и оформление заказа. Делала всё сама: от структуры и дизайна до автотестов.',
    highlights: [
      'Интерактивный торт «в разрезе» на SVG: видно все слои начинки',
      'Конструктор бенто, каталог с фильтрами, корзина и заказ',
      'Три темы оформления и сезонные эффекты, которые можно выключить',
      'Автотесты Playwright в трёх браузерах',
    ],
    stack: ['Next.js 16', 'App Router', 'TypeScript', 'SCSS-модули', 'Playwright'],
    image: '/projects/dessert-chita.webp',
    fullImage: '/projects/dessert-chita-full.webp',
    demo: 'https://annamariat.github.io/dessert-chita-demo/',
    note: 'Код в закрытом репозитории — покажу на собеседовании.',
    featured: true,
  },
  {
    id: 'vertical-group',
    title: 'Vertical Group',
    kind: 'Редизайн · 4 варианта',
    description:
      'Редизайн работающего лендинга агентства продаж. Исходников не было: я воспроизвела сайт один в один и сделала четыре варианта интерфейса, от бережного «улучшенного оригинала» до строгого чёрно-платинового «Монолита».',
    highlights: [
      'Скрипт сборки на Node.js: из одной копии сайта собирает все варианты, тексты и логику не трогает',
      'Живые эффекты: частицы на canvas, SVG-монограмма, подсветка за курсором',
      'Плавность: анимации только через transform и opacity, было 8 кадров в секунду, стало 60',
      'Готовые пакеты для переноса: ZIP, сброс кэша и инструкция для ИИ-ассистента заказчика',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'SVG', 'Canvas', 'Node.js'],
    image: '/projects/vertical-group.webp',
    fullImage: '/projects/vertical-group-full.webp',
    note: 'Макеты для обсуждения с владельцем сайта — покажу на собеседовании.',
  },
  {
    id: 'film-react-nest',
    title: 'FILM!',
    kind: 'Nest.js · бэкенд',
    description:
      'Бронирование билетов в кино: афиша, сеансы, выбор мест в зале. Фронтенд дал Яндекс Практикум, весь бэкенд написала я: от первой версии на MongoDB до PostgreSQL, Docker и публикации.',
    highlights: [
      'Переход с MongoDB на PostgreSQL без изменений в контроллерах: репозиторий через внедрение зависимостей',
      'Бронирование в транзакции с блокировкой: одно место не продадут дважды',
      'Docker с многоэтапной сборкой, nginx, сборка образов в GitHub Actions',
      'Три логгера (dev, JSON, TSKV) и тесты Jest',
    ],
    stack: ['Nest.js', 'TypeScript', 'PostgreSQL', 'TypeORM', 'Docker', 'nginx', 'Jest'],
    image: '/projects/film.webp',
    fullImage: '/projects/film-full.webp',
    demo: 'https://film-react-nest-co5t.onrender.com',
    code: 'https://github.com/annamariat/film-react-nest',
    note: 'Бесплатный сервер «просыпается» до минуты.',
  },
  {
    id: 'kogda-vyrastu',
    title: 'Когда я вырасту',
    kind: 'Фулстек-блог',
    description:
      'Блог для начинающих IT-специалистов: статьи с Markdown, лайки, комментарии и подписки. Основа — шаблон Практикума, поверх я доделала сервер и добавила модерацию, приглашения и админку.',
    highlights: [
      'Регистрация по приглашениям и премодерация статей',
      'Визуальный редактор Milkdown и защита от вредного кода в статьях',
      'Загрузка картинок с проверкой, что внутри действительно картинка',
      '43 автотеста сервера и сайта в GitHub Actions',
    ],
    stack: ['React', 'Redux Toolkit', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    image: '/projects/kogda-vyrastu.webp',
    demo: 'https://kogda-vyrastu.onrender.com',
    code: 'https://github.com/annamariat/kogda-vyrastu',
    note: 'Бесплатный сервер «просыпается» до минуты.',
  },
  {
    id: 'bad-server',
    title: 'Плохой сервер',
    kind: 'Безопасность',
    description:
      'Аудит безопасности интернет-магазина «Веб-ларёк»: нашла и закрыла 10 видов уязвимостей, от XSS и CSRF до NoSQL-инъекций и DDoS.',
    highlights: [
      'CSRF-токены, экранирование, заголовки helmet',
      'Ограничение запросов с одного IP и размеров данных',
      'Пароли переведены с md5 на bcrypt, npm audit — 0 уязвимостей',
    ],
    stack: ['Express', 'TypeScript', 'MongoDB', 'Docker', 'helmet', 'Joi'],
    image: '/projects/bad-server.webp',
    code: 'https://github.com/annamariat/bad-server',
    note: 'Запускается в Docker — как проверить, написано в README.',
  },
  {
    id: 'stellar-burgers',
    title: 'Stellar Burgers',
    kind: 'SPA',
    description:
      'Космическая бургерная: конструктор бургера, лента заказов в реальном времени, авторизация и личный кабинет.',
    highlights: [
      'Redux Toolkit: пять слайсов, createAsyncThunk, селекторы',
      'Модальные окна по адресу: кнопка «Назад» закрывает окно',
      'Автообновление токена и защищённые маршруты',
    ],
    stack: ['React 19', 'Redux Toolkit', 'React Router 7', 'Jest', 'Playwright', 'Storybook'],
    image: '/projects/stellar-burgers.webp',
    demo: 'https://annamariat.github.io/stellar-burgers/',
    code: 'https://github.com/annamariat/stellar-burgers',
  },
  {
    id: 'web-larek-express',
    title: 'Веб-ларёк: бэкенд',
    kind: 'Node.js API',
    description:
      'REST API интернет-магазина: каталог, заказы с проверкой суммы на сервере, регистрация, админка с ролями и загрузка картинок.',
    highlights: [
      'JWT: refresh-токен в httpOnly-куке с ротацией, пароли в bcrypt',
      'Защита входа от перебора паролей, заголовки helmet',
      '34 автотеста (Jest + supertest) в GitHub Actions',
    ],
    stack: ['Node.js', 'Express', 'TypeScript', 'MongoDB', 'JWT', 'Jest'],
    image: '/projects/larek-api-products.webp',
    demo: 'https://web-larek-rstr.onrender.com',
    code: 'https://github.com/annamariat/web-larek-express',
    note: 'Бесплатный сервер «просыпается» до минуты.',
  },
  {
    id: 'react-animated-modal',
    title: 'react-animated-modal',
    kind: 'Своя библиотека',
    description:
      'Доступное модальное окно для React с анимацией закрытия. Выросло из Stellar Burgers и теперь подключается туда как пакет.',
    highlights: [
      '4 анимации, включая «космическую» warp',
      'Ловушка фокуса, aria-modal, вложенные окна',
      '~2 КБ без зависимостей, типы TypeScript в комплекте',
    ],
    stack: ['React', 'TypeScript', 'Vite library mode', 'Jest'],
    image: '/projects/react-modal.webp',
    demo: 'https://annamariat.github.io/react-animated-modal/',
    code: 'https://github.com/annamariat/react-animated-modal',
  },
  {
    id: 'vue-burger',
    title: 'Vue Burger',
    kind: 'Vue 3',
    description:
      'Тот же конструктор бургера, но на Vue 3 и Pinia: переписала его, чтобы честно сравнить Vue и React.',
    highlights: [
      'Перетаскивание начинок мышью и с клавиатуры',
      'Модальное окно как дочерний маршрут',
      '35 тестов Vitest и Vue Test Utils',
    ],
    stack: ['Vue 3', 'Pinia', 'Vue Router', 'TypeScript', 'Vitest'],
    image: '/projects/vue-burger.webp',
    demo: 'https://annamariat.github.io/vue-burger-constructor/',
    code: 'https://github.com/annamariat/vue-burger-constructor',
  },
  {
    id: 'blog-customizer',
    title: 'Blog Customizer',
    kind: 'React',
    description:
      'Панель настройки оформления статьи: шрифт, размер, цвета и ширина. Изменения применяются по кнопке и сбрасываются одним нажатием.',
    highlights: [
      'Своё состояние у формы и у страницы',
      'Настройки через CSS-переменные',
      'Компоненты в Storybook',
    ],
    stack: ['React', 'TypeScript', 'SCSS', 'Storybook'],
    image: '/projects/blog-customizer.webp',
    fullImage: '/projects/blog-customizer-full.webp',
    demo: 'https://annamariat.github.io/blog-customizer/',
    code: 'https://github.com/annamariat/blog-customizer',
  },
];

// Адрес сайта в интернете — нужен поисковикам (карта сайта, robots, превью ссылок)
export const SITE_URL = 'https://annamariat.github.io';

// Яндекс Метрика — бесплатная статистика посещений.
// Номер счётчика берётся на metrika.yandex.ru → «Настройка» → вверху страницы.
// 0 — счётчик выключен: скрипт не подключается совсем.
export const METRIKA_ID: number = 115089624;

// Вебвизор (запись действий посетителя) и карта кликов — включать только по решению Анны
export const METRIKA_WEBVISOR = false;
export const METRIKA_CLICKMAP = false;

// Как спрашивать посетителя:
// 'notice'  — Метрика работает сразу, плашка сообщает о ней и даёт отказаться;
// 'consent' — Метрика включается только после нажатия «Принять» (строже, но статистики меньше).
export const METRIKA_MODE = 'notice' as 'notice' | 'consent';

// Ключ в localStorage, где запомнен выбор посетителя: 'yes' или 'no'
export const ANALYTICS_CHOICE_KEY = 'anna-dev-analytics';

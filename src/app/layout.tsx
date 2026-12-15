import type { Metadata, Viewport } from 'next';
import { Golos_Text, JetBrains_Mono } from 'next/font/google';
import { Analytics } from '@/components/Analytics';
import { SITE_URL } from '@/data/site';
import './globals.scss';

// Шрифты скачиваются при сборке и кладутся рядом с сайтом —
// посетителю не нужно ходить за ними на Google (а в России это бывает медленно).
// Оба основных — «переменные» шрифты: один файл содержит сразу все толщины,
// поэтому weight не указываем — так файлов меньше и сайт грузится быстрее.
// Golos Text — строгий деловой шрифт, сделан в России специально для русского текста
const body = Golos_Text({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-body',
});
const mono = JetBrains_Mono({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-mono',
  preload: false, // моноширинный нужен только для мелких подписей — не задерживаем ради него первый экран
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: '/' }, // «главный» адрес страницы для поисковиков
  title: 'anna.dev — фулстек-разработчица',
  description:
    'anna.dev — портфолио фулстек-разработчицы: React, Next.js, Vue, Node.js. Сайт кондитерской Dessert.Chita, Stellar Burgers, бэкенд на Express и другие проекты.',
  openGraph: {
    title: 'anna.dev — фулстек-разработчица',
    description: 'React, Next.js, Vue, Node.js. Посмотрите мои работы.',
    type: 'website',
    locale: 'ru_RU',
    images: ['/og.jpg'],
  },
  icons: { icon: '/icon.svg' },
};

export const viewport: Viewport = {
  themeColor: '#05040f',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: маленький скрипт ниже сам добавляет класс js на <html>
    <html lang="ru" className={`${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/*
          Страховка для старых браузеров и выключенного JavaScript.
          Класс js разрешает прятать блоки до их плавного появления. Если за 4 секунды
          скрипты сайта так и не запустились (браузер слишком старый), класс снимаем —
          и весь текст сразу становится видимым.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(d){d.classList.add('js');setTimeout(function(){if(!d.hasAttribute('data-ready'))d.classList.remove('js')},4000)})(document.documentElement)",
          }}
        />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}

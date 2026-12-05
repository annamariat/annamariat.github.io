import type { Metadata, Viewport } from 'next';
import { Unbounded, Manrope, JetBrains_Mono } from 'next/font/google';
import { THEME_STORAGE_KEY, THEMES } from '@/data/themes';
import './globals.scss';

// Шрифты скачиваются при сборке и кладутся рядом с сайтом —
// посетителю не нужно ходить за ними на Google (а в России это бывает медленно).
const display = Unbounded({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '600', '800'],
  variable: '--font-display',
});
const body = Manrope({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '700'],
  variable: '--font-body',
});
const mono = JetBrains_Mono({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://annamariat.github.io'),
  title: 'Анна Вахрушева — фулстек-разработчица',
  description:
    'Портфолио Анны Вахрушевой: React, Next.js, Vue, Node.js. Сайт кондитерской Dessert.Chita, Stellar Burgers, бэкенд на Express и другие проекты.',
  openGraph: {
    title: 'Анна Вахрушева — фулстек-разработчица',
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

// Тема сохраняется в localStorage. Этот крошечный скрипт срабатывает ДО отрисовки,
// чтобы страница не «мигала» темой по умолчанию (см. docs/app/guides/preventing-flash-before-hydration.md).
const themeScript = `try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');if(${JSON.stringify(
  THEMES.map((t) => t.id),
)}.indexOf(t)>-1)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ru"
      data-theme="cosmos"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

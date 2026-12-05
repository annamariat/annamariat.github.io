import type { NextConfig } from 'next';

// Сайт-портфолио собирается в набор готовых файлов (папка out/),
// которые можно положить на любой бесплатный хостинг — у нас это GitHub Pages.
// Документация: node_modules/next/dist/docs/app/guides/static-exports.md
const nextConfig: NextConfig = {
  output: 'export', // вместо сервера — статичные HTML, CSS и JS
  trailingSlash: true, // /about → /about/index.html: так GitHub Pages надёжнее находит страницы
  images: { unoptimized: true }, // без сервера картинки не сжимаются «на лету»
};

export default nextConfig;

# anna.dev — сайт-визитка фулстек-разработчика

**Сайт:** https://annamariat.github.io

Портфолио и услуги: проекты с живыми демо, кейс реального заказчика, цены и контакты.

## Технологии

- Next.js 16 (App Router, статический экспорт), React 19, TypeScript
- SCSS-модули, три темы оформления, анимации на CSS и SVG
- Доступность: проверка axe-core, работа с клавиатуры и экранным диктором
- Open Graph-превью, JSON-LD, карта сайта
- Публикация на GitHub Pages через GitHub Actions

## Запуск

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # готовый сайт в папке out/
```

Тексты сайта лежат в `src/data/` — их можно менять, не трогая вёрстку.

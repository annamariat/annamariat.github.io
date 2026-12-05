// Три «вселенные» — три варианта оформления. Цвета каждой лежат в globals.scss
// в блоках [data-theme='…'], а здесь только названия для переключателя.
export const THEMES = [
  { id: 'cosmos', label: 'Глубокий космос', color: '#8b7cff' },
  { id: 'nebula', label: 'Туманность', color: '#ff5fc8' },
  { id: 'aurora', label: 'Северное сияние', color: '#3df2a6' },
] as const;

export type ThemeId = (typeof THEMES)[number]['id'];

export const THEME_STORAGE_KEY = 'anna-portfolio-theme';

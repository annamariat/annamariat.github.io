'use client';

import { useEffect, useState } from 'react';
import { THEMES, THEME_STORAGE_KEY, type ThemeId } from '@/data/themes';
import { triggerWarp } from './Starfield';
import styles from './ThemeSwitcher.module.scss';

export function ThemeSwitcher() {
  const [theme, setTheme] = useState<ThemeId>('cosmos');

  // при загрузке узнаём, какую тему уже поставил скрипт в <head>
  useEffect(() => {
    const current = document.documentElement.dataset.theme as ThemeId | undefined;
    if (current) setTheme(current);
  }, []);

  const choose = (id: ThemeId) => {
    setTheme(id);
    document.documentElement.dataset.theme = id;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, id);
    } catch {
      // приватный режим браузера может запрещать localStorage — тогда просто не запоминаем
    }
    triggerWarp(); // смена вселенной = прыжок
  };

  return (
    <div className={styles.switcher} role="radiogroup" aria-label="Вселенная (цветовая тема)">
      {THEMES.map((t) => (
        <button
          key={t.id}
          type="button"
          role="radio"
          aria-checked={theme === t.id}
          title={t.label}
          aria-label={t.label}
          className={styles.dot}
          style={{ '--dot': t.color } as React.CSSProperties}
          onClick={() => choose(t.id)}
        />
      ))}
    </div>
  );
}

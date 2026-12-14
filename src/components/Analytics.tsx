'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';
import {
  ANALYTICS_CHOICE_KEY,
  METRIKA_CLICKMAP,
  METRIKA_ID,
  METRIKA_MODE,
  METRIKA_WEBVISOR,
} from '@/data/site';
import { reachGoal, type Goal } from '@/lib/metrika';
import styles from './Analytics.module.scss';

type Choice = 'yes' | 'no' | null;

// Официальный код счётчика Яндекс Метрики (metrika.yandex.ru → «Код счётчика»)
const snippet = `
(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
m[i].l=1*new Date();
for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
(window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
ym(${METRIKA_ID}, "init", ${JSON.stringify({
  clickmap: METRIKA_CLICKMAP,
  trackLinks: true,
  accurateTrackBounce: true,
  webvisor: METRIKA_WEBVISOR,
})});
`;

/**
 * Статистика посещений и плашка о ней.
 * Метрика подключается через next/script (strategy="afterInteractive" —
 * после того как страница ожила, чтобы не тормозить первый экран).
 * Если посетитель отказался — скрипт не загружается вовсе.
 */
export function Analytics() {
  // undefined — ещё не прочитали localStorage (так при сборке и в первый миг в браузере)
  const [choice, setChoice] = useState<Choice | undefined>(undefined);

  useEffect(() => {
    let saved: Choice = null;
    try {
      const v = localStorage.getItem(ANALYTICS_CHOICE_KEY);
      if (v === 'yes' || v === 'no') saved = v;
    } catch {
      // localStorage бывает недоступен (режим инкогнито в некоторых браузерах) — просто спросим снова
    }
    setChoice(saved);
  }, []);

  // Цели: любой элемент с data-goal="..." при клике отправляет событие в Метрику.
  // Один общий слушатель на документ — не нужно вешать onClick на каждую ссылку.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>('[data-goal]');
      if (!el) return;
      const project = el.dataset.goalProject;
      reachGoal(el.dataset.goal as Goal, project ? { project } : undefined);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  if (!METRIKA_ID) return null;

  const save = (value: 'yes' | 'no') => {
    try {
      localStorage.setItem(ANALYTICS_CHOICE_KEY, value);
    } catch {}
    if (value === 'no') {
      // официальный способ остановить уже запущенный счётчик
      (window as unknown as Record<string, boolean>)[`disableYaCounter${METRIKA_ID}`] = true;
    }
    setChoice(value);
  };

  const load = choice === 'yes' || (METRIKA_MODE === 'notice' && choice === null);

  return (
    <>
      {load && (
        <Script id="yandex-metrika" strategy="afterInteractive">
          {snippet}
        </Script>
      )}
      {choice === null && (
        <div className={styles.notice} role="region" aria-label="Статистика посещений">
          <p className={styles.text}>
            Я пользуюсь Яндекс Метрикой, чтобы видеть, какие проекты смотрят чаще. Она сохраняет cookie;
            имя и контакты не собираются.{' '}
            <a href="/privacy/">Подробнее</a>
          </p>
          <div className={styles.buttons}>
            <button type="button" className={styles.accept} onClick={() => save('yes')}>
              Принять
            </button>
            <button type="button" className={styles.decline} onClick={() => save('no')}>
              Отказаться
            </button>
          </div>
        </div>
      )}
    </>
  );
}

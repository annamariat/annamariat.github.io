'use client';

import { useState } from 'react';
import { SITE_URL } from '@/data/site';
import { profile } from '@/data/profile';
import styles from './ShareSite.module.scss';

/**
 * Скромная плашка «Поделиться» внизу сайта — для рекомендаций «из уст в уста».
 * На телефоне открывается родное меню «Поделиться» (Telegram, MAX, WhatsApp…),
 * на компьютере ссылка просто копируется.
 */
export function ShareSite() {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    // всегда делимся настоящим адресом сайта, а не тем, что открыто сейчас
    const url = `${SITE_URL}/`;
    const data = { title: `${profile.brand} — ${profile.role.toLowerCase()}`, url };

    // меню «Поделиться» — только на телефонах и планшетах; на компьютере (там Windows
    // показывает своё неудобное окно) просто копируем ссылку
    const touch = window.matchMedia('(pointer: coarse)').matches;
    if (touch && navigator.share && navigator.canShare?.(data) !== false) {
      try {
        await navigator.share(data);
        return;
      } catch (e) {
        // человек просто закрыл меню — ничего не делаем
        if ((e as Error).name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // буфер обмена недоступен — покажем адрес, чтобы его можно было скопировать вручную
      window.prompt('Скопируйте ссылку:', url);
    }
  };

  return (
    <div className={styles.share}>
      <p className={styles.text}>Знаете, кому нужен сайт? Поделитесь ссылкой — буду благодарна</p>
      <button type="button" className={styles.button} onClick={share}>
        <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" />
        </svg>
        <span aria-live="polite">{copied ? 'Ссылка скопирована ✓' : 'Поделиться'}</span>
      </button>
    </div>
  );
}

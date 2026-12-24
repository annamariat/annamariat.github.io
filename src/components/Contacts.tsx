'use client';

import { useState } from 'react';
import { profile } from '@/data/profile';
import { GOALS, reachGoal } from '@/lib/metrika';
import { Reveal } from './Reveal';
import styles from './Contacts.module.scss';

export function Contacts({ forEmployers = false }: { forEmployers?: boolean }) {
  const [copied, setCopied] = useState(false);

  // Встроенные браузеры мессенджеров часто не открывают mailto: и блокируют
  // Clipboard API, поэтому есть запасной способ копирования через textarea.
  const copyFallback = (text: string) => {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    area.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  };

  const copyEmail = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(profile.email);
      ok = true;
    } catch {
      ok = copyFallback(profile.email);
    }
    if (ok) {
      reachGoal(GOALS.copyEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } else {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contacts" className={styles.section} aria-labelledby="contacts-title">
      <Reveal className={styles.box}>
        <div className={styles.planet} aria-hidden="true" />
        <p className={styles.label}>Контакты</p>
        <h2 id="contacts-title" className={styles.title}>
          {forEmployers ? (
            <>Давайте построим <em><span style={{ whiteSpace: 'nowrap' }}>что-то</span> большое</em></>
          ) : (
            <>Есть задача? <em>Найдём решение</em></>
          )}
        </h2>
        <p className={styles.text}>
          {forEmployers
            ? 'Ищете разработчика в команду? Напишите — расскажу о проектах и отвечу на вопросы.'
            : 'Сайт, веб-приложение или отчёты из базы данных: опишите задачу простыми словами. Первая консультация бесплатно, предложу решение, назову цену и сроки.'}
        </p>

        <div className={styles.links}>
          {profile.telegram && (
            <a className={styles.primary} href={`https://t.me/${profile.telegram}`} target="_blank" rel="noreferrer" data-goal={GOALS.telegram}>
              Написать в Telegram <span aria-hidden="true">↗</span>
            </a>
          )}
          {profile.max && (
            <a className={styles.max} href={profile.max} target="_blank" rel="noreferrer" data-goal={GOALS.max}>
              <span className={styles.maxLogo} aria-hidden="true">
                M
              </span>
              Написать в MAX <span aria-hidden="true">↗</span>
            </a>
          )}
          <a className={profile.telegram ? styles.secondary : styles.primary} href={`mailto:${profile.email}`} data-goal={GOALS.email}>
            Написать на почту
          </a>
          <button type="button" className={styles.secondary} onClick={copyEmail}>
            <span aria-live="polite">{copied ? 'Адрес скопирован ✓' : profile.email}</span>
          </button>
          <p className={styles.hint}>
            Если почта не открылась — нажмите на адрес, он скопируется, и вставьте его в своё письмо.
          </p>
          <a className={styles.secondary} href={profile.github} target="_blank" rel="noreferrer" data-goal={GOALS.github}>
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </Reveal>
    </section>
  );
}

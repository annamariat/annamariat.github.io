'use client';

import { useState } from 'react';
import { profile } from '@/data/profile';
import { Reveal } from './Reveal';
import styles from './Contacts.module.scss';

export function Contacts() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contacts" className={styles.section} aria-labelledby="contacts-title">
      <Reveal className={styles.box}>
        <div className={styles.planet} aria-hidden="true" />
        <p className={styles.label}>07 · Контакты</p>
        <h2 id="contacts-title" className={styles.title}>
          Давайте построим <em><span style={{ whiteSpace: 'nowrap' }}>что-то</span> большое</em>
        </h2>
        <p className={styles.text}>
          Ищу команду, где смогу расти и приносить пользу, и беру проекты на заказ. Напишите — отвечу быстро.
        </p>

        <div className={styles.links}>
          {profile.telegram && (
            <a className={styles.primary} href={`https://t.me/${profile.telegram}`} target="_blank" rel="noreferrer">
              Написать в Telegram <span aria-hidden="true">↗</span>
            </a>
          )}
          {profile.max && (
            <a className={styles.max} href={profile.max} target="_blank" rel="noreferrer">
              <span className={styles.maxLogo} aria-hidden="true">
                M
              </span>
              Написать в MAX <span aria-hidden="true">↗</span>
            </a>
          )}
          <a className={profile.telegram ? styles.secondary : styles.primary} href={`mailto:${profile.email}`}>
            Написать на почту
          </a>
          <button type="button" className={styles.secondary} onClick={copyEmail}>
            <span aria-live="polite">{copied ? 'Скопировано ✓' : profile.email}</span>
          </button>
          <a className={styles.secondary} href={profile.github} target="_blank" rel="noreferrer">
            GitHub <span aria-hidden="true">↗</span>
          </a>
          {profile.fl && (
            <a className={styles.secondary} href={profile.fl} target="_blank" rel="noreferrer">
              Профиль на FL.ru <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </Reveal>
    </section>
  );
}

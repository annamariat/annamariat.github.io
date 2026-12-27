'use client';

import { useEffect, useRef, useState } from 'react';
import { profile } from '@/data/profile';
import { GOALS } from '@/lib/metrika';
import styles from './FloatingContact.module.scss';

/**
 * Плавающая кнопка «Написать» в углу экрана.
 * Появляется, когда пролистали главный экран, и прячется у блока «Контакты» —
 * там и так все кнопки на виду.
 */
export function FloatingContact() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  // копируем адрес; если браузер не разрешил, открываем почту
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  useEffect(() => {
    let pastHero = false;
    let atContacts = false;
    const update = () => {
      const show = pastHero && !atContacts;
      setVisible(show);
      if (!show) setOpen(false);
    };

    const onScroll = () => {
      pastHero = window.scrollY > window.innerHeight * 0.6;
      update();
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const contacts = document.getElementById('contacts');
    const observer = new IntersectionObserver(
      ([entry]) => {
        atContacts = entry.isIntersecting;
        update();
      },
      { threshold: 0.2 },
    );
    if (contacts) observer.observe(contacts);

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  // закрываем меню по Escape и по клику мимо него
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, [open]);

  const links = [
    profile.telegram && {
      href: `https://t.me/${profile.telegram}`,
      label: 'Telegram',
      icon: '✈',
      className: styles.telegram,
      goal: GOALS.telegram,
    },
    profile.max && { href: profile.max, label: 'MAX', icon: 'M', className: styles.max, goal: GOALS.max },
    { href: `mailto:${profile.email}`, label: 'Написать на почту', icon: '@', className: styles.mail, goal: GOALS.email },
  ].filter(Boolean) as { href: string; label: string; icon: string; className: string; goal: string }[];

  return (
    <div ref={rootRef} className={`${styles.root} ${visible ? styles.visible : ''}`} inert={!visible}>
      <ul id="floating-contact-menu" className={`${styles.menu} ${open ? styles.menuOpen : ''}`} inert={!open}>
        {links.map((link, i) => (
          <li key={link.href} style={{ '--i': i } as React.CSSProperties}>
            <a
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              className={styles.item}
              data-goal={link.goal}
              onClick={(e) => {
                if (link.href.startsWith('mailto:')) {
                  e.preventDefault();
                  copyEmail();
                } else {
                  setOpen(false);
                }
              }}
            >
              <span className={`${styles.itemIcon} ${link.className}`} aria-hidden="true">
                {link.icon}
              </span>
              <span aria-live="polite">
                {copied && link.href.startsWith('mailto:') ? 'Адрес скопирован ✓' : link.label}
              </span>
            </a>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className={`${styles.fab} ${open ? styles.fabOpen : ''}`}
        aria-expanded={open}
        aria-controls="floating-contact-menu"
        aria-label={open ? 'Закрыть меню связи' : 'Написать мне'}
        onClick={() => setOpen((v) => !v)}
      >
        <span className={styles.fabIcon} aria-hidden="true">
          {/* облачко сообщения, при открытии превращается в крестик */}
          <svg viewBox="0 0 24 24" width="26" height="26" className={styles.chat}>
            <path
              d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.2 3.6c-.5.4-1.3.1-1.3-.6V16A2.5 2.5 0 0 1 4 13.5v-8Z"
              fill="currentColor"
            />
            <circle cx="8.5" cy="9.5" r="1.2" fill="var(--bg)" />
            <circle cx="12" cy="9.5" r="1.2" fill="var(--bg)" />
            <circle cx="15.5" cy="9.5" r="1.2" fill="var(--bg)" />
          </svg>
          <svg viewBox="0 0 24 24" width="22" height="22" className={styles.close}>
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </span>
        <span className={styles.fabLabel}>Написать</span>
      </button>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { triggerWarp } from './Starfield';
import { ThemeSwitcher } from './ThemeSwitcher';
import styles from './Header.module.scss';

const links = [
  { href: '#about', label: 'Обо мне' },
  { href: '#skills', label: 'Навыки' },
  { href: '#projects', label: 'Работы' },
  { href: '#contacts', label: 'Контакты' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // после небольшой прокрутки шапка становится «стеклянной»
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = () => {
    triggerWarp();
    setOpen(false);
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <a href="#top" className={styles.logo} onClick={go} aria-label="Анна Вахрушева, в начало страницы">
        <span className={styles.logoMark} aria-hidden="true" />
        <span>
          anna<span className={styles.logoDot}>.</span>dev
        </span>
      </a>

      <nav className={`${styles.nav} ${open ? styles.navOpen : ''}`} aria-label="Разделы сайта">
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={go}>
            {link.label}
          </a>
        ))}
      </nav>

      <div className={styles.side}>
        <ThemeSwitcher />
        <button
          type="button"
          className={styles.burger}
          aria-expanded={open}
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

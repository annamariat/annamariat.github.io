'use client';

import { useEffect, useState } from 'react';
import { triggerWarp } from './Starfield';
import { ThemeSwitcher } from './ThemeSwitcher';
import styles from './Header.module.scss';

const links = [
  { href: '#about', label: 'Обо мне' },
  { href: '#skills', label: 'Навыки' },
  { href: '#projects', label: 'Работы' },
  { href: '#services', label: 'Услуги' },
  { href: '#contacts', label: 'Контакты' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [progress, setProgress] = useState(0);

  // после небольшой прокрутки шапка становится «стеклянной»
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // какой раздел сейчас на экране — тот пункт меню и подсвечиваем
  useEffect(() => {
    const sections = links
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive('#' + entry.target.id);
        }
      },
      // считаем раздел активным, когда он пересекает середину экрана
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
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
          <a
            key={link.href}
            href={link.href}
            onClick={go}
            aria-current={active === link.href ? 'true' : undefined}
          >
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

      {/* полоска прогресса прочтения страницы */}
      <span className={styles.progress} style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
    </header>
  );
}

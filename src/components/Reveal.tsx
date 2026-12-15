'use client';

import { useEffect, useRef } from 'react';

type Props = {
  children: React.ReactNode;
  as?: 'div' | 'li' | 'article' | 'section';
  className?: string;
  delay?: number; // секунды
};

/**
 * Обёртка, которая плавно показывает содержимое, когда оно появляется на экране.
 * IntersectionObserver — встроенный в браузер «наблюдатель»: он сам сообщает,
 * что элемент попал в видимую область, и не нужно слушать прокрутку.
 */
export function Reveal({ children, as: Tag = 'div', className = '', delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    // отмечаем: скрипты сайта запустились (см. страховку в layout.tsx)
    document.documentElement.setAttribute('data-ready', '');
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible');
          observer.disconnect(); // показали один раз — больше не следим
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={`reveal ${className}`}
      style={{ '--delay': `${delay}s` } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
}

'use client';

import { useEffect } from 'react';

// Вспышка под пальцем: только для касаний, мышь не трогаем
export function TouchSpark() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const spark = (x: number, y: number, size: number, css: string, dx: number, dy: number, scale: number) => {
      const el = document.createElement('span');
      el.setAttribute('aria-hidden', 'true');
      el.style.cssText = `position:fixed;left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size}px;border-radius:50%;pointer-events:none;z-index:9999;${css}`;
      document.body.appendChild(el);
      el.animate(
        [
          { transform: 'translate(0, 0) scale(0.4)', opacity: 1 },
          { transform: `translate(${dx}px, ${dy}px) scale(${scale})`, opacity: 0 },
        ],
        { duration: 600, easing: 'ease-out' },
      ).onfinish = () => el.remove();
    };

    const onTap = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') return;
      spark(e.clientX, e.clientY, 44, 'border:2px solid #3ee6f5;box-shadow:0 0 18px #8b7bff;', 0, 0, 1.8);
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI * 2 * i) / 6;
        const color = i % 2 ? '#3ee6f5' : '#8b7bff';
        spark(e.clientX, e.clientY, 7, `background:${color};box-shadow:0 0 8px ${color};`, Math.cos(a) * 42, Math.sin(a) * 42, 0.6);
      }
    };

    window.addEventListener('pointerup', onTap);
    return () => window.removeEventListener('pointerup', onTap);
  }, []);

  return null;
}

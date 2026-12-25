'use client';

import { useEffect } from 'react';

// Вспышка под пальцем
export function TouchSpark() {
  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const spark = (x: number, y: number, size: number, css: string, dx: number, dy: number, scale: number) => {
      const el = document.createElement('span');
      el.setAttribute('aria-hidden', 'true');
      el.style.cssText = `position:fixed;left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size}px;border-radius:50%;pointer-events:none;z-index:2147483647;${css}`;
      document.body.appendChild(el);
      el.animate(
        [
          { transform: 'translate(0, 0) scale(0.5)', opacity: 1 },
          { transform: `translate(${dx}px, ${dy}px) scale(${scale})`, opacity: 0 },
        ],
        { duration: 900, easing: 'ease-out' },
      ).onfinish = () => el.remove();
    };

    const onTouch = (e: TouchEvent) => {
      const { clientX: x, clientY: y } = e.changedTouches[0];
      spark(x, y, 70, 'border:3px solid #3ee6f5;box-shadow:0 0 30px #8b7bff, inset 0 0 20px #8b7bff;', 0, 0, calm ? 1 : 2);
      if (calm) return;
      for (let i = 0; i < 10; i++) {
        const a = (Math.PI * 2 * i) / 10;
        const color = i % 2 ? '#3ee6f5' : '#8b7bff';
        spark(x, y, 12, `background:${color};box-shadow:0 0 14px ${color};`, Math.cos(a) * 80, Math.sin(a) * 80, 0.5);
      }
    };

    document.addEventListener('touchstart', onTouch, { passive: true });
    return () => document.removeEventListener('touchstart', onTouch);
  }, []);

  return null;
}

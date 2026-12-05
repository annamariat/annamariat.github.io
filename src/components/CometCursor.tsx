'use client';

import { useEffect, useRef } from 'react';
import styles from './CometCursor.module.scss';

/**
 * Светящаяся «комета», которая плавно догоняет курсор.
 * Обычный курсор остаётся на месте — комета только украшение.
 * Включается лишь на компьютере с мышью и если в системе не выбрано «уменьшить движение».
 */
export function CometCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return;

    const pos = { x: -100, y: -100 };
    const target = { x: -100, y: -100 };
    let frame = 0;

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      el.dataset.visible = 'true';
      // над ссылками и кнопками комета раздувается
      const interactive = (e.target as Element | null)?.closest('a, button');
      el.dataset.hover = interactive ? 'true' : 'false';
    };
    const onLeave = () => {
      el.dataset.visible = 'false';
    };

    const loop = () => {
      // каждый кадр проходим 18% оставшегося пути — получается плавное «догоняние»
      pos.x += (target.x - pos.x) * 0.18;
      pos.y += (target.y - pos.y) * 0.18;
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    window.addEventListener('pointermove', onMove);
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={ref} className={styles.comet} aria-hidden="true">
      <span />
    </div>
  );
}

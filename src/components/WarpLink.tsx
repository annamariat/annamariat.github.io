'use client';

import { useRef } from 'react';
import { triggerWarp } from './Starfield';

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  /** Кнопка «притягивается» к курсору, как магнит */
  magnetic?: boolean;
};

/** Обычная ссылка-якорь, но при нажатии звёзды делают прыжок */
export function WarpLink({ magnetic = false, onClick, onPointerMove, onPointerLeave, ...props }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);

  const move = (e: React.PointerEvent<HTMLAnchorElement>) => {
    onPointerMove?.(e);
    const el = ref.current;
    if (!magnetic || !el || e.pointerType !== 'mouse') return;
    const rect = el.getBoundingClientRect();
    // насколько курсор отошёл от центра кнопки — на четверть этого и сдвигаем её
    const dx = (e.clientX - rect.left - rect.width / 2) * 0.25;
    const dy = (e.clientY - rect.top - rect.height / 2) * 0.35;
    // свойство translate не мешает transform из CSS-ховера
    el.style.translate = `${dx}px ${dy}px`;
  };

  const leave = (e: React.PointerEvent<HTMLAnchorElement>) => {
    onPointerLeave?.(e);
    if (ref.current) ref.current.style.translate = '';
  };

  return (
    <a
      {...props}
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      onClick={(e) => {
        triggerWarp();
        onClick?.(e);
      }}
    />
  );
}

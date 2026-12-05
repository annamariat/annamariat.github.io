'use client';

import { triggerWarp } from './Starfield';

/** Обычная ссылка-якорь, но при нажатии звёзды делают прыжок */
export function WarpLink(props: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      {...props}
      onClick={(e) => {
        triggerWarp();
        props.onClick?.(e);
      }}
    />
  );
}

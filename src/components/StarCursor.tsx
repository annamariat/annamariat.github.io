'use client';

import { useEffect, useRef } from 'react';

// «Цветок жизни»: окружности на треугольной сетке внутри большого круга
const R = 10;
const centers: [string, string][] = [];
for (let q = -3; q <= 3; q++) {
  for (let s = -3; s <= 3; s++) {
    if (Math.abs(q + s) <= 3) centers.push([(R * (q + s / 2)).toFixed(2), ((R * s * Math.sqrt(3)) / 2).toFixed(2)]);
  }
}

export function StarCursor() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg || !window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    let x = 0, y = 0, toX = 0, toY = 0, size = 1, toSize = 1, turn = 0, frame = 0, seen = false;

    const move = (e: MouseEvent) => {
      toX = e.clientX;
      toY = e.clientY;
      if (!seen) { x = toX; y = toY; seen = true; }
      svg.style.opacity = '0.35';
    };
    const down = () => { toSize = 1.7; };
    const up = () => { toSize = 1; };
    const hide = () => { svg.style.opacity = '0'; };

    const draw = () => {
      x += (toX - x) * 0.12;
      y += (toY - y) * 0.12;
      size += (toSize - size) * 0.15;
      turn += 0.2;
      svg.style.transform = `translate(${x - 26}px, ${y - 26}px) scale(${size}) rotate(${turn}deg)`;
      frame = requestAnimationFrame(draw);
    };

    window.addEventListener('mousemove', move);
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);
    document.documentElement.addEventListener('mouseleave', hide);
    draw();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
      document.documentElement.removeEventListener('mouseleave', hide);
    };
  }, []);

  return (
    <svg ref={ref} aria-hidden="true" viewBox="-34 -34 68 68" width="52" height="52" fill="none" stroke="url(#flowerShine)" strokeWidth="1"
      style={{ position: 'fixed', left: 0, top: 0, opacity: 0, pointerEvents: 'none', zIndex: 9999, filter: 'drop-shadow(0 0 4px #8b7bff)' }}>
      <defs>
        <linearGradient id="flowerShine" gradientUnits="userSpaceOnUse" x1="-32" y1="-32" x2="32" y2="32">
          <stop offset="0" stopColor="#ff8a5c" />
          <stop offset="0.25" stopColor="#ffe66d" />
          <stop offset="0.5" stopColor="#3ee6f5" />
          <stop offset="0.75" stopColor="#8b7bff" />
          <stop offset="1" stopColor="#ff7bd5" />
        </linearGradient>
        <clipPath id="flowerClip">
          <circle r={R * 3} />
        </clipPath>
      </defs>
      <g clipPath="url(#flowerClip)">
        {centers.map(([cx, cy]) => (
          <circle key={`${cx} ${cy}`} cx={cx} cy={cy} r={R} />
        ))}
      </g>
      <circle r={R * 3} />
      <circle r={R * 3 + 2} />
    </svg>
  );
}

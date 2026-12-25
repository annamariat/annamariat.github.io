'use client';

import { useEffect, useRef } from 'react';

const points = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1]);
const edges: [number, number][] = [];
for (let i = 0; i < 8; i++) {
  for (let j = i + 1; j < 8; j++) {
    if ([3, 5, 6].includes(i ^ j)) edges.push([i, j]);
  }
}

export function StarCursor() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    // только для мыши и без включённого «уменьшения движения»
    if (!svg || !window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const lines = svg.querySelectorAll('line');
    let x = 0, y = 0, toX = 0, toY = 0, size = 1, toSize = 1, turn = 0, frame = 0, seen = false;

    const move = (e: MouseEvent) => {
      toX = e.clientX;
      toY = e.clientY;
      if (!seen) { x = toX; y = toY; seen = true; }
      svg.style.opacity = '1';
    };
    const down = () => { toSize = 1.8; };
    const up = () => { toSize = 1; };
    const hide = () => { svg.style.opacity = '0'; };

    const draw = () => {
      x += (toX - x) * 0.12;
      y += (toY - y) * 0.12;
      size += (toSize - size) * 0.15;
      turn += 0.015;
      svg.style.transform = `translate(${x - 30}px, ${y - 30}px) scale(${size})`;
      const flat = points.map(([px, py, pz]) => {
        const x1 = px * Math.cos(turn) + pz * Math.sin(turn);
        const z1 = pz * Math.cos(turn) - px * Math.sin(turn);
        return [x1 * 13, (py * Math.cos(0.5) - z1 * Math.sin(0.5)) * 13];
      });
      edges.forEach(([i, j], n) => {
        lines[n].setAttribute('x1', String(flat[i][0]));
        lines[n].setAttribute('y1', String(flat[i][1]));
        lines[n].setAttribute('x2', String(flat[j][0]));
        lines[n].setAttribute('y2', String(flat[j][1]));
      });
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
    <svg ref={ref} aria-hidden="true" viewBox="-30 -30 60 60" width="60" height="60"
      style={{ position: 'fixed', left: 0, top: 0, opacity: 0, overflow: 'visible', pointerEvents: 'none', zIndex: 9999, filter: 'drop-shadow(0 0 5px #8b7bff)' }}>
      {edges.map(([i], n) => (
        <line key={n} stroke={[0, 3, 5, 6].includes(i) ? '#8b7bff' : '#3ee6f5'} strokeWidth="1.2" strokeLinecap="round" />
      ))}
    </svg>
  );
}

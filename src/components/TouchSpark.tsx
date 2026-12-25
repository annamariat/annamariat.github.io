'use client';

import { useEffect } from 'react';

const NS = 'http://www.w3.org/2000/svg';
const DURATION = 800;

// 8 вершин куба; диагонали его граней образуют два тетраэдра — звёздный октаэдр
const points = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1]);
const edges: [number, number][] = [];
for (let i = 0; i < 8; i++) {
  for (let j = i + 1; j < 8; j++) {
    if ([3, 5, 6].includes(i ^ j)) edges.push([i, j]);
  }
}

export function TouchSpark() {
  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const onTouch = (e: TouchEvent) => {
      const { clientX: x, clientY: y } = e.changedTouches[0];
      const svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('viewBox', '-30 -30 60 60');
      svg.setAttribute('aria-hidden', 'true');
      svg.style.cssText = `position:fixed;left:${x - 30}px;top:${y - 30}px;width:60px;height:60px;overflow:visible;pointer-events:none;z-index:2147483647;filter:drop-shadow(0 0 5px #8b7bff);`;

      const lines = edges.map(([i]) => {
        const line = document.createElementNS(NS, 'line');
        const first = [0, 3, 5, 6].includes(i);
        line.setAttribute('stroke', first ? '#8b7bff' : '#3ee6f5');
        line.setAttribute('stroke-width', '1.2');
        line.setAttribute('stroke-linecap', 'round');
        svg.appendChild(line);
        return line;
      });

      const draw = (turn: number) => {
        const flat = points.map(([px, py, pz]) => {
          const x1 = px * Math.cos(turn) + pz * Math.sin(turn);
          const z1 = pz * Math.cos(turn) - px * Math.sin(turn);
          const y1 = py * Math.cos(0.5) - z1 * Math.sin(0.5);
          return [x1 * 16, y1 * 16];
        });
        edges.forEach(([i, j], n) => {
          lines[n].setAttribute('x1', String(flat[i][0]));
          lines[n].setAttribute('y1', String(flat[i][1]));
          lines[n].setAttribute('x2', String(flat[j][0]));
          lines[n].setAttribute('y2', String(flat[j][1]));
        });
      };

      draw(0.4);
      document.body.appendChild(svg);
      svg.animate(
        [
          { transform: calm ? 'scale(1)' : 'scale(0.5)', opacity: 1 },
          { transform: calm ? 'scale(1)' : 'scale(1.3)', opacity: 0 },
        ],
        { duration: DURATION, easing: 'ease-in' },
      ).onfinish = () => svg.remove();

      if (calm) return;
      const start = performance.now();
      const spin = (now: number) => {
        const passed = now - start;
        draw(0.4 + (passed / DURATION) * 1.8);
        if (passed < DURATION) requestAnimationFrame(spin);
      };
      requestAnimationFrame(spin);
    };

    document.addEventListener('touchstart', onTouch, { passive: true });
    return () => document.removeEventListener('touchstart', onTouch);
  }, []);

  return null;
}

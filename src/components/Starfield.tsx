'use client';

import { useEffect, useRef } from 'react';
import styles from './Starfield.module.scss';

const WARP_EVENT = 'portfolio:warp';

/** Запустить «прыжок через гиперпространство» из любого места сайта */
export function triggerWarp() {
  window.dispatchEvent(new Event(WARP_EVENT));
}

type Star = { x: number; y: number; z: number; px: number; py: number; tw: number };
type Meteor = { x: number; y: number; vx: number; vy: number; life: number };

const BASE_SPEED = 0.0007; // обычный медленный полёт
const WARP_SPEED = 0.035; // скорость во время прыжка
const WARP_MS = 900;

/**
 * Живое звёздное небо на <canvas>.
 * Каждая звезда — точка в 3D (x, y, z). Каждый кадр z уменьшается — звезда «летит» на нас,
 * а на экран её переносит простая перспектива: экранный x = x / z.
 */
export function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let meteor: Meteor | null = null;
    let nextMeteorAt = performance.now() + 4000;
    let speed = BASE_SPEED;
    let warpUntil = 0;
    let frame = 0;
    // параллакс: небо чуть-чуть смещается вслед за мышью
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    let starRgb = '236, 234, 255';
    const readColor = () => {
      starRgb = getComputedStyle(document.documentElement).getPropertyValue('--star').trim() || starRgb;
    };
    readColor();
    const themeObserver = new MutationObserver(readColor);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    const makeStar = (z = Math.random()): Star => ({
      x: (Math.random() - 0.5) * 2,
      y: (Math.random() - 0.5) * 2,
      z: Math.max(z, 0.05),
      px: 0,
      py: 0,
      tw: Math.random() * Math.PI * 2,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(700, Math.round((width * height) / 3200));
      stars = Array.from({ length: count }, () => makeStar());
    };

    const project = (s: Star) => {
      const focal = Math.max(width, height) * 0.5;
      const cx = width / 2 + pointer.x * 30;
      const cy = height / 2 + pointer.y * 30;
      return { sx: cx + (s.x / s.z) * focal, sy: cy + (s.y / s.z) * focal };
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      // плавно разгоняемся до прыжка и так же плавно тормозим
      const target = now < warpUntil ? WARP_SPEED : BASE_SPEED;
      speed += (target - speed) * 0.08;
      const warpness = Math.min(1, (speed - BASE_SPEED) / (WARP_SPEED - BASE_SPEED));

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      for (const s of stars) {
        const prev = project(s);
        s.z -= speed;
        if (s.z <= 0.05) {
          Object.assign(s, makeStar(1));
          continue;
        }
        const { sx, sy } = project(s);
        if (sx < -50 || sx > width + 50 || sy < -50 || sy > height + 50) {
          Object.assign(s, makeStar(1));
          continue;
        }
        const depth = 1 - s.z; // 0 — далеко, 1 — близко
        const twinkle = 0.75 + Math.sin(now * 0.002 + s.tw) * 0.25;
        const alpha = Math.min(1, depth * 1.4 + 0.1) * twinkle;
        const size = 0.4 + depth * 1.8;

        if (warpness > 0.05) {
          // во время прыжка звёзды вытягиваются в линии
          ctx.strokeStyle = `rgba(${starRgb}, ${alpha})`;
          ctx.lineWidth = size;
          ctx.beginPath();
          ctx.moveTo(prev.sx, prev.sy);
          ctx.lineTo(sx, sy);
          ctx.stroke();
        } else {
          ctx.fillStyle = `rgba(${starRgb}, ${alpha})`;
          ctx.beginPath();
          ctx.arc(sx, sy, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // падающая звезда раз в несколько секунд
      if (!meteor && now > nextMeteorAt) {
        meteor = {
          x: Math.random() * width * 0.7 + width * 0.3,
          y: Math.random() * height * 0.3,
          vx: -(6 + Math.random() * 4),
          vy: 2.5 + Math.random() * 2,
          life: 1,
        };
      }
      if (meteor) {
        const tail = 14;
        const grad = ctx.createLinearGradient(meteor.x, meteor.y, meteor.x - meteor.vx * tail, meteor.y - meteor.vy * tail);
        grad.addColorStop(0, `rgba(${starRgb}, ${meteor.life})`);
        grad.addColorStop(1, `rgba(${starRgb}, 0)`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(meteor.x, meteor.y);
        ctx.lineTo(meteor.x - meteor.vx * tail, meteor.y - meteor.vy * tail);
        ctx.stroke();
        meteor.x += meteor.vx;
        meteor.y += meteor.vy;
        meteor.life -= 0.012;
        if (meteor.life <= 0) {
          meteor = null;
          nextMeteorAt = now + 6000 + Math.random() * 8000;
        }
      }

      if (!reduceMotion) frame = requestAnimationFrame(draw);
    };

    const onPointer = (e: PointerEvent) => {
      pointer.tx = e.clientX / window.innerWidth - 0.5;
      pointer.ty = e.clientY / window.innerHeight - 0.5;
    };
    const onWarp = () => {
      if (reduceMotion) return;
      warpUntil = performance.now() + WARP_MS;
    };

    resize();
    // при открытии сайта — короткий прыжок «из гиперпространства»
    if (!reduceMotion) warpUntil = performance.now() + 700;
    frame = requestAnimationFrame(draw);

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointer);
    window.addEventListener(WARP_EVENT, onWarp);
    return () => {
      cancelAnimationFrame(frame);
      themeObserver.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener(WARP_EVENT, onWarp);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
}

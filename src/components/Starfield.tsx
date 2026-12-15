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
    // Слабое устройство: телефон/планшет, мало ядер процессора или мало памяти.
    // Для него рисуем меньше звёзд и 30 кадров в секунду вместо 60 — глазу почти не заметно,
    // а телефону вдвое легче.
    const nav = navigator as Navigator & { deviceMemory?: number };
    const weak =
      window.matchMedia('(pointer: coarse)').matches ||
      (navigator.hardwareConcurrency || 8) <= 4 ||
      (nav.deviceMemory || 8) <= 4;
    // доля звёзд: 1 — все; уменьшается сама, если устройство не успевает
    let quality = weak ? 0.35 : 1;
    let slowFrames = 0;
    let lastFrame = 0;
    // небо «замерло»: даже минимум звёзд устройству тяжело — оставляем неподвижную картинку
    let frozen = false;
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

    const makeStar = (z = Math.random()): Star => ({
      x: (Math.random() - 0.5) * 2,
      y: (Math.random() - 0.5) * 2,
      z: Math.max(z, 0.05),
      px: 0,
      py: 0,
      tw: Math.random() * Math.PI * 2,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, weak ? 1.5 : 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(60, Math.round(Math.min(700, (width * height) / 3200) * quality));
      stars = Array.from({ length: count }, () => makeStar());
    };

    const project = (s: Star) => {
      const focal = Math.max(width, height) * 0.5;
      const cx = width / 2 + pointer.x * 30;
      const cy = height / 2 + pointer.y * 30;
      return { sx: cx + (s.x / s.z) * focal, sy: cy + (s.y / s.z) * focal };
    };

    const draw = (now: number) => {
      if (frozen) return;
      if (!reduceMotion) frame = requestAnimationFrame(draw);
      const delta = now - lastFrame;
      // на слабом устройстве пропускаем каждый второй кадр (~30 кадров в секунду)
      if (weak && delta < 30) return;
      lastFrame = now;
      // Сторож скорости: если кадры подряд рисуются дольше 40 мс (телефон «задыхается»),
      // убираем половину звёзд. Так небо само подстраивается под любое устройство.
      if (delta > 40 && delta < 500) slowFrames++;
      else slowFrames = Math.max(0, slowFrames - 1);
      if (slowFrames > 20 && stars.length > 60) {
        quality /= 2;
        stars = stars.slice(0, Math.max(60, Math.floor(stars.length / 2)));
        slowFrames = 0;
      } else if (slowFrames > 20) {
        frozen = true; // этот кадр дорисуется, следующих не будет
      }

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
          if (size < 1.4) {
            // крошечная звезда — квадратик неотличим от кружка, а рисуется в разы быстрее
            ctx.fillRect(sx - size, sy - size, size * 2, size * 2);
          } else {
            ctx.beginPath();
            ctx.arc(sx, sy, size, 0, Math.PI * 2);
            ctx.fill();
          }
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
    // (на слабом устройстве без него: вытянутые в линии звёзды рисуются дольше всего)
    if (!reduceMotion && !weak) warpUntil = performance.now() + 700;
    // На слабом устройстве зажигаем небо, когда браузер освободится после загрузки:
    // сначала человек видит текст и может нажимать кнопки, а звёзды — следом.
    let idle = 0;
    const start = () => {
      frame = requestAnimationFrame(draw);
    };
    if (weak && 'requestIdleCallback' in window) idle = window.requestIdleCallback(start, { timeout: 2500 });
    else if (weak) idle = window.setTimeout(start, 1200);
    else start();

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointer);
    window.addEventListener(WARP_EVENT, onWarp);
    return () => {
      cancelAnimationFrame(frame);
      if (idle && 'cancelIdleCallback' in window) window.cancelIdleCallback(idle);
      clearTimeout(idle);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener(WARP_EVENT, onWarp);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
}

import { METRIKA_ID } from '@/data/site';

// Имена целей. Такие же идентификаторы заведены в интерфейсе Метрики:
// «Цели» → «Добавить цель» → «Целевое событие (JS-событие)».
export const GOALS = {
  telegram: 'click_telegram',
  max: 'click_max',
  email: 'click_email',
  copyEmail: 'copy_email',
  github: 'click_github',
  demo: 'click_demo',
  code: 'click_code',
} as const;

export type Goal = (typeof GOALS)[keyof typeof GOALS];

type Ym = (id: number, method: string, ...args: unknown[]) => void;

// Метрика загружается не сразу (см. Analytics.tsx). Цели, достигнутые до её загрузки,
// ждут здесь и отправляются, как только счётчик появится.
const pending: [Goal, Record<string, string> | undefined][] = [];

const getYm = () => (window as unknown as { ym?: Ym }).ym;

/** Отправить в Метрику «достигнута цель». Если счётчик выключен — тихо ничего не делаем. */
export function reachGoal(goal: Goal, params?: Record<string, string>) {
  if (!METRIKA_ID || typeof window === 'undefined') return;
  const ym = getYm();
  if (ym) ym(METRIKA_ID, 'reachGoal', goal, params);
  else pending.push([goal, params]);
}

/** Отправить накопленные цели — вызывается сразу после запуска счётчика. */
export function flushGoals() {
  const ym = getYm();
  if (!ym) return;
  for (const [goal, params] of pending.splice(0)) ym(METRIKA_ID, 'reachGoal', goal, params);
}

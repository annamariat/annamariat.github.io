import { METRIKA_ID } from '@/data/site';

// Имена целей. Такие же идентификаторы надо завести в интерфейсе Метрики:
// «Цели» → «Добавить цель» → «JavaScript-событие».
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

/** Отправить в Метрику «достигнута цель». Если счётчик выключен или заблокирован — тихо ничего не делаем. */
export function reachGoal(goal: Goal, params?: Record<string, string>) {
  if (!METRIKA_ID || typeof window === 'undefined') return;
  const ym = (window as unknown as { ym?: Ym }).ym;
  ym?.(METRIKA_ID, 'reachGoal', goal, params);
}

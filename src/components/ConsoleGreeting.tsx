'use client';

import { useEffect } from 'react';
import { profile } from '@/data/profile';

/** Пасхалка для разработчиков, которые откроют консоль браузера (F12) */
export function ConsoleGreeting() {
  useEffect(() => {
    console.log(
      '%c👩‍🚀 Привет, коллега!',
      'font-size:20px;font-weight:bold;color:#8b7cff',
    );
    console.log(`Раз уж ты здесь, вот код этого сайта: ${profile.sourceCode}`);
    console.log(`А ещё я ищу команду. Пиши: ${profile.email}`);
  }, []);
  return null;
}

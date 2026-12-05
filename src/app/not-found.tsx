import type { Metadata } from 'next';
import { Starfield } from '@/components/Starfield';
import { WarpLink } from '@/components/WarpLink';
import styles from './not-found.module.scss';

export const metadata: Metadata = {
  title: 'Потерялись в космосе — 404',
};

// При статической выгрузке Next.js превращает эту страницу в out/404.html,
// а GitHub Pages сам показывает её для любого несуществующего адреса.
export default function NotFound() {
  return (
    <main className={styles.page}>
      <Starfield />
      <div className={styles.planet} aria-hidden="true">
        <span className={styles.astronaut}>👩‍🚀</span>
      </div>
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>Вы улетели за пределы карты</h1>
      <p className={styles.text}>
        Такой страницы во вселенной нет. Но есть путь домой — один прыжок через гиперпространство.
      </p>
      <WarpLink href="/" className={styles.home} magnetic>
        Вернуться на главную
      </WarpLink>
    </main>
  );
}

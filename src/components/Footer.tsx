import { profile } from '@/data/profile';
import { GOALS } from '@/lib/metrika';
import { ShareSite } from './ShareSite';
import styles from './Footer.module.scss';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <ShareSite />
      <p>© {new Date().getFullYear()} {profile.brand}</p>
      <p>
        Дизайн и код этого сайта — мои: Next.js, SCSS, Canvas ·{' '}
        <a href={profile.sourceCode} target="_blank" rel="noreferrer" data-goal={GOALS.github}>
          посмотреть код
        </a>{' '}
        · <a href="/employers/">работодателям</a> · <a href="/privacy/">политика конфиденциальности</a>
      </p>
    </footer>
  );
}

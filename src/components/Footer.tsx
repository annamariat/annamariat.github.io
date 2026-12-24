import { profile } from '@/data/profile';
import { GOALS } from '@/lib/metrika';
import { ShareSite } from './ShareSite';
import styles from './Footer.module.scss';

export function Footer({ forEmployers = false }: { forEmployers?: boolean }) {
  return (
    <footer className={styles.footer}>
      {!forEmployers && <ShareSite />}
      <p>© {new Date().getFullYear()} {profile.brand}</p>
      <p>
        Дизайн и код этого сайта — мои: Next.js, SCSS, Canvas ·{' '}
        <a href={profile.sourceCode} target="_blank" rel="noreferrer" data-goal={GOALS.github}>
          посмотреть код
        </a>{' '}
        · <a href={forEmployers ? '/' : '/employers/'}>{forEmployers ? 'заказчикам' : 'работодателям'}</a> · <a href="/privacy/">политика конфиденциальности</a>
      </p>
    </footer>
  );
}

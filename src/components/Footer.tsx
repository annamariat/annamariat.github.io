import { profile } from '@/data/profile';
import { ShareSite } from './ShareSite';
import styles from './Footer.module.scss';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <ShareSite />
      <p>© {new Date().getFullYear()} {profile.brand}</p>
      <p>
        Сайт сделан на Next.js и SCSS ·{' '}
        <a href={profile.sourceCode} target="_blank" rel="noreferrer">
          код этого сайта
        </a>
      </p>
    </footer>
  );
}

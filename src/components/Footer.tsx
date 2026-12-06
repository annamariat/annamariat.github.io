import { profile } from '@/data/profile';
import styles from './Footer.module.scss';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <p>© {new Date().getFullYear()} {profile.name} · {profile.brand}</p>
      <p>
        Сайт сделан на Next.js и SCSS ·{' '}
        <a href={profile.sourceCode} target="_blank" rel="noreferrer">
          код этого сайта
        </a>
      </p>
    </footer>
  );
}

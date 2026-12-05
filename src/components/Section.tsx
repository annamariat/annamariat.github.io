import { Reveal } from './Reveal';
import styles from './Section.module.scss';

type Props = {
  id: string;
  index: string; // «01», «02»… — как координаты в бортовом журнале
  label: string;
  title: React.ReactNode;
  children: React.ReactNode;
};

/** Общая обёртка раздела: номер, подпись и большой заголовок */
export function Section({ id, index, label, title, children }: Props) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-title`}>
      <Reveal className={styles.head}>
        <p className={styles.label}>
          <span className={styles.index}>{index}</span>
          <span className={styles.line} aria-hidden="true" />
          {label}
        </p>
        <h2 id={`${id}-title`} className={styles.title}>
          {title}
        </h2>
      </Reveal>
      {children}
    </section>
  );
}

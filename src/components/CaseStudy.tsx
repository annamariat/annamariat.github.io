import { caseStudy } from '@/data/services';
import { GOALS } from '@/lib/metrika';
import { Reveal } from './Reveal';
import { Section } from './Section';
import styles from './CaseStudy.module.scss';

export function CaseStudy() {
  const { problem, solution, result, images, demo, review } = caseStudy;

  return (
    <Section
      id="case"
      index="03"
      label="Кейс"
      title={
        <>
          Dessert.Chita: заказ торта <em>без переписки</em>
        </>
      }
    >
      <div className={styles.layout}>
        {/* два «телефона» с настоящими экранами сайта */}
        <Reveal className={styles.phones}>
          {images.map((img, i) => (
            <figure key={img.src} className={`${styles.phone} ${i === 1 ? styles.phoneBack : ''}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.src} alt={img.alt} width={390} height={844} loading="lazy" />
            </figure>
          ))}
          <span className={styles.badge}>Реальный заказчик</span>
        </Reveal>

        <div className={styles.story}>
          <Reveal className={styles.block}>
            <p className={styles.blockLabel}>
              <span>01</span> Задача
            </p>
            <p className={styles.problem}>{problem}</p>
          </Reveal>

          <Reveal className={styles.block}>
            <p className={styles.blockLabel}>
              <span>02</span> Что я сделала
            </p>
            <ul className={styles.solution}>
              {solution.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className={styles.block}>
            <p className={styles.blockLabel}>
              <span>03</span> Результат
            </p>
            <ul className={styles.result}>
              {result.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <a className={styles.demo} href={demo} target="_blank" rel="noreferrer" data-goal={GOALS.demo} data-goal-project="Dessert.Chita — кейс">
              Попробовать конструктор <span aria-hidden="true">↗</span>
            </a>
          </Reveal>
        </div>
      </div>

      {review && (
        <Reveal>
          <blockquote className={styles.review}>
            <p className={styles.reviewLabel}>
              <span aria-hidden="true">💬</span> Отзыв заказчицы
            </p>
            <p>«{review.text}»</p>
            <footer>— {review.author}</footer>
          </blockquote>
        </Reveal>
      )}
    </Section>
  );
}

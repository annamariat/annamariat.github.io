import { Reveal } from './Reveal';
import { Section } from './Section';
import styles from './CaseStudy.module.scss';

const solution = [
  { title: 'Воспроизвела сайт', text: 'Исходников не было, поэтому собрала лендинг заново один в один.' },
  { title: 'Четыре варианта дизайна', text: 'От бережного «улучшенного оригинала» до строгого чёрно-платинового «Монолита».' },
  { title: 'Живые эффекты', text: 'Частицы на canvas, SVG-монограмма и подсветка за курсором.' },
  { title: 'Готовый пакет для переноса', text: 'ZIP, сброс кэша и инструкция для ИИ-ассистента заказчика.' },
];

const result = [
  'Все варианты можно посмотреть на одной странице и сравнить',
  'ZIP легко скачать и добавить в свой код',
  'Анимации стали плавными: было 8 кадров в секунду, стало 60',
];

export function CaseVertical() {
  return (
    <Section id="case-vertical" index="04" label="Кейс" title={<>Vertical Group: редизайн <em>в четырёх вариантах</em></>}>
      <div className={styles.layout}>
        <Reveal className={styles.phones}>
          <figure className={styles.phone}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/projects/vg-improved.webp" alt="Vertical Group: вариант «Улучшенный оригинал»" width={390} height={844} loading="lazy" />
          </figure>
          <figure className={`${styles.phone} ${styles.phoneBack}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/projects/vg-original.webp" alt="Vertical Group: вариант «Оригинал»" width={390} height={844} loading="lazy" />
          </figure>
          <span className={styles.badge}>Реальный заказчик</span>
        </Reveal>

        <div className={styles.story}>
          <Reveal className={styles.block}>
            <p className={styles.blockLabel}><span>01</span> Задача</p>
            <p className={styles.problem}>Обновить дизайн работающего лендинга агентства продаж, сохранив тексты и логику.</p>
          </Reveal>

          <Reveal className={styles.block}>
            <p className={styles.blockLabel}><span>02</span> Что я сделала</p>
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
            <p className={styles.blockLabel}><span>03</span> Результат</p>
            <ul className={styles.result}>
              {result.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <Reveal>
        <blockquote className={styles.review}>
          <p className={styles.reviewLabel}><span aria-hidden="true">💬</span> Отзыв заказчика</p>
          <p>«Всё ну очень круто! Спасибо! Я даже не ожидал такого. Больше всего мне понравилось, что все варианты можно посмотреть на одной странице и сравнить. Самое крутое, что zip можно легко скачать и добавить в мой код!»</p>
          <footer>— директор компании «Вертикаль Групп»</footer>
        </blockquote>
      </Reveal>
    </Section>
  );
}

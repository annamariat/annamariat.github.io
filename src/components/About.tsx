import { about, journey, stats } from '@/data/profile';
import { Counter } from './Counter';
import { Reveal } from './Reveal';
import { Section } from './Section';
import styles from './About.module.scss';

export function About() {
  return (
    <Section
      id="about"
      index="01"
      label="Обо мне"
      title={
        <>
          Из юриспруденции — <em>в код</em>
        </>
      }
    >
      <div className={styles.grid}>
        <div className={styles.text}>
          {about.map((p, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>

        <div className={styles.side}>
          <ul className={styles.stats}>
            {stats.map((s, i) => (
              <Reveal as="li" key={s.label} className={styles.stat} delay={i * 0.08}>
                <Counter value={s.value} className={styles.value} />
                <span className={styles.statLabel}>{s.label}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>

      <h3 className={styles.journeyTitle}>Мой путь — как созвездие: каждая звезда — новый шаг</h3>
      <ol className={styles.journey}>
        {journey.map((step, i) => (
          <Reveal
            as="li"
            key={step.title}
            className={`${styles.step} ${i === journey.length - 1 ? styles.current : ''}`}
            delay={0.05}
          >
            <span className={styles.star} aria-hidden="true" />
            <span className={styles.stepNum}>{String(i + 1).padStart(2, '0')}</span>
            <h4 className={styles.stepTitle}>{step.title}</h4>
            <p className={styles.stepText}>{step.text}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

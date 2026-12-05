import { extraServices, process, services } from '@/data/services';
import { Reveal } from './Reveal';
import { Section } from './Section';
import { WarpLink } from './WarpLink';
import styles from './Services.module.scss';

export function Services() {
  return (
    <Section
      id="services"
      index="05"
      label="Услуги"
      title={
        <>
          Чем я могу <em>помочь вам</em>
        </>
      }
    >
      <div className={styles.cards}>
        {services.map((s, i) => (
          <Reveal as="article" key={s.title} className={styles.card} delay={i * 0.1}>
            <span className={styles.icon} aria-hidden="true">
              {s.icon}
            </span>
            <h3 className={styles.title}>{s.title}</h3>
            <p className={styles.text}>{s.text}</p>
            <ul className={styles.points}>
              {s.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <p className={styles.extra}>{extraServices}</p>
      </Reveal>

      <h3 className={styles.processTitle}>Как я работаю</h3>
      {/* четыре шага на одной орбите-траектории */}
      <ol className={styles.process}>
        {process.map((step, i) => (
          <Reveal as="li" key={step.title} className={styles.step} delay={i * 0.12}>
            <span className={styles.stepNum} aria-hidden="true">
              {i + 1}
            </span>
            <h4 className={styles.stepTitle}>{step.title}</h4>
            <p className={styles.stepText}>{step.text}</p>
          </Reveal>
        ))}
      </ol>

      <Reveal className={styles.cta}>
        <p>Есть идея или задача? Расскажите — отвечу и предложу решение.</p>
        <WarpLink href="#contacts" className={styles.ctaButton} magnetic>
          Обсудить проект <span aria-hidden="true">→</span>
        </WarpLink>
      </Reveal>
    </Section>
  );
}

import { care, extraServices, included, priceNotes, prices, process, services } from '@/data/services';
import { Reveal } from './Reveal';
import { Section } from './Section';
import { WarpLink } from './WarpLink';
import styles from './Services.module.scss';

export function Services() {
  return (
    <Section
      id="services"
      index="04"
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

      <h3 className={styles.processTitle}>Сколько стоит</h3>
      <div className={styles.prices}>
        {prices.map((p, i) => (
          <Reveal
            as="article"
            key={p.title}
            className={p.wide ? `${styles.priceCard} ${styles.priceWide}` : styles.priceCard}
            delay={i * 0.1}
          >
            <div>
              <h4 className={styles.priceTitle}>{p.title}</h4>
              <p className={styles.priceSubtitle}>{p.subtitle}</p>
              <p className={styles.price}>
                {p.price}
                {p.period && <span className={styles.period}>{p.period}</span>}
              </p>
              <p className={styles.term}>{p.meta}</p>
            </div>
            <ul className={styles.points}>
              {p.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
      <Reveal className={styles.priceNotes}>
        {priceNotes.map((note) => (
          <p key={note}>{note}</p>
        ))}
      </Reveal>

      <Reveal className={styles.included}>
        <h4 className={styles.includedTitle}>В каждый сайт уже входит — чтобы его находили и он приносил заказы</h4>
        <ul className={styles.points}>
          {included.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Reveal>

      <h3 className={styles.processTitle}>Со мной спокойно</h3>
      <ul className={styles.care}>
        {care.map((c, i) => (
          <Reveal as="li" key={c.title} className={styles.careItem} delay={i * 0.08}>
            <span className={styles.careIcon} aria-hidden="true">
              {c.icon}
            </span>
            <div>
              <h4 className={styles.careTitle}>{c.title}</h4>
              <p className={styles.careText}>{c.text}</p>
            </div>
          </Reveal>
        ))}
      </ul>

      <Reveal className={styles.cta}>
        <p>Не нашли подходящий вариант? Расскажите о задаче — я честно скажу, что получится, и назову цену и сроки.</p>
        <WarpLink href="#contacts" className={styles.ctaButton} magnetic>
          Обсудить проект <span aria-hidden="true">→</span>
        </WarpLink>
      </Reveal>
    </Section>
  );
}

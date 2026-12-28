import { faq } from '@/data/faq';
import { Reveal } from './Reveal';
import { Section } from './Section';
import styles from './Faq.module.scss';

/**
 * Аккордеон на встроенных тегах <details> и <summary>:
 * открывается и закрывается без единой строчки JavaScript,
 * работает с клавиатуры и понятен программам чтения экрана.
 */
export function Faq() {
  return (
    <Section
      id="faq"
      index="05"
      label="Вопросы"
      title={
        <>
          Частые <em>вопросы</em>
        </>
      }
    >
      <div className={styles.list}>
        {faq.map((item, i) => (
          <Reveal key={item.q} delay={i * 0.05}>
            <details className={styles.item} name="faq">
              <summary className={styles.question}>
                {item.q}
                <span className={styles.icon} aria-hidden="true" />
              </summary>
              <p className={styles.answer}>{item.a}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

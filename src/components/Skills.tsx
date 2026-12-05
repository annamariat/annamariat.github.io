import { skills } from '@/data/profile';
import { Reveal } from './Reveal';
import { Section } from './Section';
import styles from './Skills.module.scss';

const icons = ['◐', '◎', '✦', '⌘'];

export function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      label="Навыки"
      title={
        <>
          Мой <em>бортовой</em> набор инструментов
        </>
      }
    >
      <div className={styles.grid}>
        {skills.map((group, i) => (
          <Reveal as="article" key={group.group} className={styles.card} delay={i * 0.08}>
            <h3 className={styles.title}>
              <span className={styles.icon} aria-hidden="true">
                {icons[i]}
              </span>
              {group.group}
            </h3>
            <ul className={styles.list}>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import type { Project } from '@/data/projects';
import styles from './Projects.module.scss';

function host(url: string) {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

export function ProjectCard({ project }: { project: Project }) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  // На телефоне нет наведения мышью, поэтому длинный скриншот
  // прокручивается сам, когда карточка оказывается на экране.
  useEffect(() => {
    const el = ref.current;
    if (!el || !project.fullImage || !window.matchMedia('(hover: none)').matches) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.3, // карточка может быть выше экрана, поэтому хватит трети
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [project.fullImage]);

  // «прожектор»: запоминаем, где мышь, а CSS рисует там световое пятно
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const screenUrl = project.demo ?? project.code ?? '';

  return (
    <article
      ref={ref}
      className={`${styles.card} ${project.featured ? styles.featured : ''} ${inView ? styles.inView : ''}`}
      onPointerMove={onMove}
    >
      <div className={styles.frame}>
        <div className={styles.frameBar} aria-hidden="true">
          <span />
          <span />
          <span />
          <p>{host(screenUrl)}</p>
        </div>
        {project.fullImage ? (
          // длинный скриншот: при наведении страница «прокручивается» внутри рамки
          <div
            className={`${styles.screen} ${styles.scrollable}`}
            style={{ backgroundImage: `url(${project.fullImage})` }}
            role="img"
            aria-label={`Скриншот сайта ${project.title}`}
          />
        ) : (
          <div
            className={styles.screen}
            style={{ backgroundImage: `url(${project.image})` }}
            role="img"
            aria-label={`Скриншот проекта ${project.title}`}
          />
        )}
      </div>

      <div className={styles.body}>
        <p className={styles.kind}>{project.kind}</p>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.description}>{project.description}</p>

        <ul className={styles.highlights}>
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>

        <ul className={styles.stack} aria-label="Технологии">
          {project.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>

        <div className={styles.links}>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" className={styles.demo}>
              Открыть демо <span aria-hidden="true">↗</span>
            </a>
          )}
          {project.code && (
            <a href={project.code} target="_blank" rel="noreferrer" className={styles.code}>
              Код на GitHub <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
        {project.note && <p className={styles.note}>{project.note}</p>}
      </div>
    </article>
  );
}

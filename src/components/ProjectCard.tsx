'use client';

import { useEffect, useRef, useState } from 'react';
import type { Project } from '@/data/projects';
import { GOALS } from '@/lib/metrika';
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
          <p>{screenUrl ? host(screenUrl) : project.title}</p>
        </div>
        {/*
          Обычная картинка с loading="lazy": браузер скачает её, только когда до карточки
          почти долистали. Длинный скриншот при наведении «прокручивается» внутри рамки —
          это делает плавная смена object-position сверху вниз.
        */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={`${styles.screen} ${project.fullImage ? styles.scrollable : ''}`}
          src={project.fullImage ?? project.image}
          alt={`Скриншот проекта ${project.title}`}
          loading="lazy"
          decoding="async"
        />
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
            <a href={project.demo} target="_blank" rel="noreferrer" className={styles.demo} data-goal={GOALS.demo} data-goal-project={project.title}>
              Открыть демо<span className="visually-hidden"> проекта {project.title}</span> <span aria-hidden="true">↗</span>
            </a>
          )}
          {project.code && (
            <a href={project.code} target="_blank" rel="noreferrer" className={styles.code} data-goal={GOALS.code} data-goal-project={project.title}>
              Код на GitHub<span className="visually-hidden"> проекта {project.title}</span> <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
        {project.note && <p className={styles.note}>{project.note}</p>}
      </div>
    </article>
  );
}

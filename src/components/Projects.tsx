import { projects } from '@/data/projects';
import { ProjectCard } from './ProjectCard';
import { Reveal } from './Reveal';
import { Section } from './Section';
import styles from './Projects.module.scss';

export function Projects({ limit }: { limit?: number }) {
  return (
    <Section
      id="projects"
      index={limit ? '02' : '03'}
      label="Работы"
      title={
        <>
          Проекты, которые <em>можно потрогать</em>
        </>
      }
    >
      <p className={styles.lead}>
        У каждого проекта есть живое демо — открывайте и нажимайте. Длинные страницы прокручиваются прямо в карточке.
      </p>
      <div className={styles.grid}>
        {projects.filter((p) => p.id !== 'vertical-group').slice(0, limit).map((project, i) => (
          <Reveal key={project.id} className={styles.cell} delay={(i % 3) * 0.08}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
      {limit && (
        <p className={styles.more}>
          <a href="/employers/#projects">Все проекты <span aria-hidden="true">→</span></a>
        </p>
      )}
    </Section>
  );
}

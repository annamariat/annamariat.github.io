import type { Metadata } from 'next';
import styles from '@/components/Projects.module.scss';
import { profile } from '@/data/profile';
import { About } from '@/components/About';
import { Contacts } from '@/components/Contacts';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Projects } from '@/components/Projects';
import { Skills } from '@/components/Skills';
import { Starfield } from '@/components/Starfield';

export const metadata: Metadata = {
  title: 'Анна Вахрушева — фулстек-разработчик: опыт и проекты',
  description: 'Навыки, учебные и рабочие проекты фулстек-разработчика: React, Next.js, Vue, Node.js.',
  alternates: { canonical: '/employers/' },
};

export default function Employers() {
  return (
    <>
      <Starfield />
      <Header />
      <main id="main">
        <p className={styles.more} style={{ margin: '130px 24px 0', flexWrap: 'wrap', alignItems: 'center', gap: 20, textAlign: 'center' }}>
          Этот сайт я сделала сама, от дизайна до публикации
          <a href={profile.sourceCode} target="_blank" rel="noreferrer">
            заглянуть внутрь <span aria-hidden="true">→</span>
          </a>
        </p>
        <About />
        <Skills />
        <Projects />
        <Contacts forEmployers />
      </main>
      <Footer forEmployers />
    </>
  );
}

import type { Metadata } from 'next';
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
        <About />
        <Skills />
        <Projects />
        <Contacts forEmployers />
      </main>
      <Footer forEmployers />
    </>
  );
}

import { About } from '@/components/About';
import { ConsoleGreeting } from '@/components/ConsoleGreeting';
import { CometCursor } from '@/components/CometCursor';
import { Contacts } from '@/components/Contacts';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Projects } from '@/components/Projects';
import { Skills } from '@/components/Skills';
import { Starfield } from '@/components/Starfield';

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Перейти к содержанию
      </a>
      <Starfield />
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contacts />
      </main>
      <Footer />
      <CometCursor />
      <ConsoleGreeting />
    </>
  );
}

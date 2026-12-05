import { About } from '@/components/About';
import { ConsoleGreeting } from '@/components/ConsoleGreeting';
import { CaseStudy } from '@/components/CaseStudy';
import { CometCursor } from '@/components/CometCursor';
import { Contacts } from '@/components/Contacts';
import { Faq } from '@/components/Faq';
import { FloatingContact } from '@/components/FloatingContact';
import { Footer } from '@/components/Footer';
import { JsonLd } from '@/components/JsonLd';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Projects } from '@/components/Projects';
import { Services } from '@/components/Services';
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
        <CaseStudy />
        <Services />
        <Faq />
        <Contacts />
      </main>
      <Footer />
      <FloatingContact />
      <CometCursor />
      <ConsoleGreeting />
      <JsonLd />
    </>
  );
}

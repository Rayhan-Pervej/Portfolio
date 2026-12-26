import About from '@/components/About';
import Contact from '@/components/Contact';
import Experience from '@/components/Experience';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Menu from '@/components/Menu';
import Reveal from '@/components/Reveal';
import Skills from '@/components/Skills';
import Work from '@/components/Work';

export default function Home() {
  return (
    <>
      <Menu />
      <main>
        <Hero />
        <Work />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}

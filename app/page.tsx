import About from '@/components/About';
import Ambient from '@/components/Ambient';
import Contact from '@/components/Contact';
import Experience from '@/components/Experience';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Repos from '@/components/Repos';
import Skills from '@/components/Skills';

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Ambient />
      <Header />
      <main className="relative z-10 flex-1">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Repos />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

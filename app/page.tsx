import Ambient from '@/components/Ambient';
import About from '@/components/About';
import BackToTop from '@/components/BackToTop';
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
    <div className="relative min-h-screen bg-paper">
      <Ambient />
      <div className="corner-dots pointer-events-none absolute left-0 top-0 h-56 w-56" aria-hidden="true" />
      <div className="corner-dots pointer-events-none absolute bottom-0 right-0 h-56 w-56 rotate-180" aria-hidden="true" />
      <Header />
      <main className="relative z-10 mx-auto w-full max-w-column px-5 pb-16 pt-24 lg:ml-[max(16rem,calc(50%-32rem))] lg:mr-auto lg:px-0 lg:pt-16">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Repos />
        <Experience />
        <Contact />
        <Footer />
      </main>
      <BackToTop />
    </div>
  );
}

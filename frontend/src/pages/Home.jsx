/* ============================================================
   Home Page — Assembles all sections
   ============================================================ */
import Hero from '../sections/Hero';
import About from '../sections/About';
import Skills from '../sections/Skills';
import Portfolio from '../sections/Portfolio';
import Reels from '../sections/Reels';
import Instagram from '../sections/Instagram';
import Testimonials from '../sections/Testimonials';
import Contact from '../sections/Contact';

const Home = () => {
  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Portfolio />
      <Reels />
      <Instagram />
      <Testimonials />
      <Contact />
    </main>
  );
};

export default Home;

import Navbar from './components/navbar';
import Hero from './components/hero';
import TechMarquee from './components/tech-marquee';
import About from './components/about';
import Skills from './components/skills';
import Experience from './components/experience';
import Education from './components/education';
import Projects from './components/projects';
import Contact from './components/contact';
import Footer from './components/footer';
import IntroLoader from './components/intro-loader';
import ScrollProgress from './components/scroll-progress';

export default function Home() {
  return (
    <>
      <IntroLoader />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <TechMarquee />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

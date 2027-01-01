import { useLanguage } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Method from './components/Method';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-paper text-ink transition-colors duration-300">
      <a
        href="#contenu-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[100] focus:bg-burgundy focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-burgundy-fg"
      >
        {t.a11y.skipToMain}
      </a>

      <Navbar />

      <main id="contenu-principal">
        <Hero />
        <About />
        <Method />
        <Skills />
        <Projects />
        <Resume />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

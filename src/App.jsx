import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import { useLang } from './context/LangContext';

export default function App() {
  const { t } = useLang();
  return (
    <div className="min-h-screen text-zinc-900 dark:text-zinc-100 transition-colors">
      <div className="galaxy-bg" aria-hidden="true"></div>
      <a href="#contenido" className="skip-link">{t.skipLink}</a>
      <Navbar />
      <main id="contenido">
        <Hero />
        <About />
        <Education />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="py-8 border-t border-zinc-200 dark:border-zinc-800 text-center text-sm text-zinc-500 dark:text-zinc-400">
        <p>{t.footer(new Date().getFullYear())}</p>
      </footer>
    </div>
  );
}

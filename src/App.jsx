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
      <div className="galaxy-bg" aria-hidden="true">
        <div className="magic-aura">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div className="magic-dust">
          {[
            { l: 4, c: 'gold', d: 11, del: -2, s: 5 },
            { l: 12, c: 'red', d: 14, del: -7, s: 4 },
            { l: 21, c: 'violet', d: 13, del: -11, s: 6 },
            { l: 29, c: 'gold', d: 16, del: -4, s: 3 },
            { l: 37, c: 'red', d: 12, del: -9, s: 5 },
            { l: 45, c: 'gold', d: 15, del: -13, s: 4 },
            { l: 53, c: 'violet', d: 12, del: -1, s: 5 },
            { l: 61, c: 'gold', d: 14, del: -6, s: 6 },
            { l: 68, c: 'red', d: 17, del: -10, s: 3 },
            { l: 76, c: 'gold', d: 13, del: -3, s: 5 },
            { l: 84, c: 'violet', d: 15, del: -8, s: 4 },
            { l: 91, c: 'red', d: 12, del: -12, s: 6 },
            { l: 96, c: 'gold', d: 16, del: -5, s: 4 },
            { l: 8, c: 'violet', d: 18, del: -14, s: 3 },
            { l: 48, c: 'gold', d: 19, del: -16, s: 4 },
            { l: 72, c: 'gold', d: 17, del: -15, s: 5 }
          ].map((p, i) => (
            <span
              key={i}
              className={p.c}
              style={{
                left: `${p.l}%`,
                width: `${p.s}px`,
                height: `${p.s}px`,
                animationDuration: `${p.d}s`,
                animationDelay: `${p.del}s`
              }}
            />
          ))}
        </div>
      </div>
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

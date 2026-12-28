import React from 'react';
import { useLang } from '../context/LangContext';
import { personalInfo } from '../data/content';

export default function About() {
  const { t } = useLang();

  return (
    <section id="sobre-mi" className="py-20 border-t border-zinc-200 dark:border-zinc-800 scroll-mt-16 bg-white/40 dark:bg-zinc-900/40 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-8">{t.aboutTitle}</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4 text-zinc-600 dark:text-zinc-300">
            <p>
              {t.aboutP1a}
              <strong className="text-red-600 dark:text-red-400">{personalInfo.name}</strong>
              {t.aboutP1b}
              <strong className="text-red-600 dark:text-red-400">{personalInfo.institution}</strong>
              {t.aboutP1c}
            </p>
            <p>{t.aboutP2}</p>
            <p>{t.aboutP3}</p>
          </div>
          <div className="flex items-center justify-center print:hidden">
            <div className="w-64 h-64 rounded-full overflow-hidden bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center shadow-2xl border-4 border-red-500/20">
              <img
                src={personalInfo.avatar}
                alt={personalInfo.name}
                width="256"
                height="256"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

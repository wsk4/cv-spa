import React from 'react';
import { Github, Mail, ArrowRight, Code2, Download } from 'lucide-react';
import { personalInfo } from '../data/content';
import { useLang } from '../context/LangContext';

export default function Hero() {
  const { tx, t } = useLang();

  return (
    <section id="inicio" className="pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-500/10 via-transparent to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-7 space-y-6 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-400 text-sm font-medium border border-red-200 dark:border-red-900">
              <Code2 className="w-4 h-4" aria-hidden="true" />
              <span>{t.badge}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
              {t.greeting} <span className="text-red-600 dark:text-red-500">{personalInfo.name}</span>
            </h1>

            <p className="text-xl font-medium text-zinc-600 dark:text-zinc-300">
              {tx(personalInfo.role)}
            </p>

            <p className="text-base text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto md:mx-0 leading-relaxed">
              {tx(personalInfo.bio)}
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2 print:hidden">
              <a
                href="#proyectos"
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-medium shadow-lg shadow-red-600/25 transition-all transform hover:-translate-y-0.5"
              >
                {t.ctaProjects}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#contacto"
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-200 dark:bg-zinc-800 hover:bg-zinc-300 dark:hover:bg-zinc-700 text-zinc-900 dark:text-zinc-100 font-medium transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                {t.ctaContact}
              </a>

              <button
                onClick={() => window.print()}
                className="flex items-center gap-2 px-6 py-3 rounded-xl border border-red-200 dark:border-red-900 text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 font-medium transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                {t.downloadCv}
              </button>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-6 pt-4 text-zinc-500 dark:text-zinc-400">
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hover:text-red-600 dark:hover:text-red-400 transition-colors flex items-center gap-1.5 text-sm font-medium">
                <Github className="w-5 h-5" aria-hidden="true" /> {t.github}
              </a>
              <span aria-hidden="true">•</span>
              <span className="text-sm">📍 {tx(personalInfo.location)}</span>
            </div>
          </div>

          <div className="md:col-span-5 flex justify-center print:hidden">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-3xl overflow-hidden shadow-2xl border-4 border-red-500/20 bg-gradient-to-br from-red-600 to-rose-900 flex items-center justify-center group">
              <img
                src={personalInfo.avatar}
                alt={personalInfo.name}
                width="320"
                height="320"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { Mail, Github, MapPin } from 'lucide-react';
import { personalInfo } from '../data/content';
import { useLang } from '../context/LangContext';

export default function Contact() {
  const { tx, t } = useLang();

  return (
    <section id="contacto" className="py-20 bg-zinc-100/70 dark:bg-zinc-900/70 backdrop-blur-md scroll-mt-16">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4">{t.contactTitle}</h2>
        <p className="text-zinc-600 dark:text-zinc-400 mb-10 max-w-xl mx-auto">
          {t.contactText}
        </p>
        <div className="flex flex-wrap justify-center items-center gap-6">
          <a
            href={`mailto:${personalInfo.email}`}
            className="flex items-center gap-3 px-6 py-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-medium shadow-lg shadow-red-600/25 transition-colors"
          >
            <Mail className="w-5 h-5" aria-hidden="true" />
            {t.sendEmail}
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-6 py-4 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-medium"
          >
            <Github className="w-5 h-5" aria-hidden="true" />
            {t.viewGithub}
          </a>
          <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400">
            <MapPin className="w-5 h-5 text-red-500" aria-hidden="true" />
            <span>{tx(personalInfo.location)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

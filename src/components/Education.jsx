import React from 'react';
import { GraduationCap } from 'lucide-react';
import { educationList } from '../data/content';
import { useLang } from '../context/LangContext';

export default function Education() {
  const { tx, t } = useLang();

  return (
    <section id="educacion" className="py-20 bg-zinc-100/70 dark:bg-zinc-900/70 backdrop-blur-md scroll-mt-16">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 rounded-xl bg-red-100 dark:bg-red-950">
            <GraduationCap className="w-6 h-6 text-red-600 dark:text-red-400" aria-hidden="true" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white">{t.educationTitle}</h2>
        </div>
        <div className="space-y-4">
          {educationList.map((edu, idx) => (
            <div key={idx} className="bg-white dark:bg-zinc-950 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-zinc-900 dark:text-white">{tx(edu.degree)}</h3>
                  <p className="text-red-600 dark:text-red-400 font-medium">{edu.institution}</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-red-50 dark:bg-red-950 text-red-700 dark:text-red-400 text-sm font-medium">
                  {tx(edu.period)}
                </span>
              </div>
              <p className="mt-4 text-zinc-600 dark:text-zinc-300">{tx(edu.description)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

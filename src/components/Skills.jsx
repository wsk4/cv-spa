import React from 'react';
import { Wrench } from 'lucide-react';
import { skillsList } from '../data/content';
import { useLang } from '../context/LangContext';

export default function Skills() {
  const { tx, t } = useLang();

  return (
    <section id="habilidades" className="py-20 bg-zinc-100/70 dark:bg-zinc-900/70 backdrop-blur-md scroll-mt-16">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 rounded-xl bg-red-100 dark:bg-red-950">
            <Wrench className="w-6 h-6 text-red-600 dark:text-red-400" aria-hidden="true" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white">{t.skillsTitle}</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillsList.map((group, idx) => (
            <div key={idx} className="bg-white dark:bg-zinc-950 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800">
              <h3 className="text-xl font-semibold text-red-600 dark:text-red-400 mb-4">{tx(group.category)}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill, i) => (
                  <span key={i} className="px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

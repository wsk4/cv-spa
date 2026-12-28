import React from 'react';
import { FolderGit2, Github, ExternalLink } from 'lucide-react';
import { projectsList } from '../data/content';
import { useLang } from '../context/LangContext';

export default function Projects() {
  const { tx, t } = useLang();

  return (
    <section id="proyectos" className="py-20 scroll-mt-16 bg-white/40 dark:bg-zinc-900/40 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 rounded-xl bg-red-100 dark:bg-red-950">
            <FolderGit2 className="w-6 h-6 text-red-600 dark:text-red-400" aria-hidden="true" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white">{t.projectsTitle}</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {projectsList.map((proj, idx) => (
            <div key={idx} className="bg-white dark:bg-zinc-950 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden hover:border-red-500 dark:hover:border-red-600 transition-colors group">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">{proj.title}</h3>
                <p className="mt-2 text-zinc-600 dark:text-zinc-400 text-sm">{tx(proj.description)}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {proj.tags.map((tag, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-red-50 dark:bg-red-950 text-red-700 dark:text-red-400 text-xs font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex gap-3">
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400"
                  >
                    <Github className="w-4 h-4" aria-hidden="true" /> {t.code}
                  </a>
                  {proj.demo && (
                    <a
                      href={proj.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400"
                    >
                      <ExternalLink className="w-4 h-4" aria-hidden="true" /> {t.demo}
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

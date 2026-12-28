import React from 'react';
import { Sun, Moon, Briefcase, GraduationCap, Code, User, Mail, FolderGit2, Wrench, Menu, X, Languages } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useLang } from '../context/LangContext';
import { navSections } from '../data/content';

export default function Navbar() {
  const { darkMode, toggleTheme } = useTheme();
  const { lang, setLang, t } = useLang();
  const [isOpen, setIsOpen] = React.useState(false);
  const [active, setActive] = React.useState('inicio');

  const icons = {
    'sobre-mi': User,
    'educacion': GraduationCap,
    'experiencia': Briefcase,
    'habilidades': Wrench,
    'proyectos': FolderGit2,
    'contacto': Mail,
    'inicio': Code
  };

  // Resalta la sección visible actualmente (scroll spy)
  React.useEffect(() => {
    const sections = navSections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const label = (item) => (lang === 'es' ? item.es : item.en);

  return (
    <header className="print:hidden fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#inicio" className="text-xl font-bold tracking-tight text-red-600 dark:text-red-500 flex items-center gap-2">
            <Code className="w-6 h-6" aria-hidden="true" />
            <span>wsk4.dev</span>
          </a>

          <nav aria-label={t.navLabel} className="hidden md:flex items-center space-x-1">
            {navSections.map((item) => {
              const Icon = icons[item.id];
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40'
                      : 'text-zinc-600 dark:text-zinc-300 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30'
                  }`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                  {label(item)}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
              className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-sm font-semibold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              aria-label={t.langLabel}
            >
              <Languages className="w-5 h-5" aria-hidden="true" />
              {lang.toUpperCase()}
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              aria-label={t.themeLabel}
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-400" aria-hidden="true" /> : <Moon className="w-5 h-5 text-zinc-700" aria-hidden="true" />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-label="Menú"
              className="md:hidden p-2 rounded-lg text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              {isOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 px-4 pt-2 pb-4 space-y-1">
          {navSections.map((item) => {
            const Icon = icons[item.id];
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-base font-medium text-zinc-700 dark:text-zinc-200 hover:bg-red-50 dark:hover:bg-red-950/40 hover:text-red-600 dark:hover:text-red-400"
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
                {label(item)}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
}

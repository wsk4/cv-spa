import React from 'react';

export default function About() {
  return (
    <section id="sobre-mi" className="py-20 border-t border-zinc-200 dark:border-zinc-800 scroll-mt-16">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-8">Sobre mí</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4 text-zinc-600 dark:text-zinc-300">
            <p>
              Soy <strong className="text-red-600 dark:text-red-400">Matías González</strong>, estudiante de Ingeniería en Informática con mención en Desarrollo Software en <strong className="text-red-600 dark:text-red-400">Duoc UC</strong>.
            </p>
            <p>
              Me apasiona construir aplicaciones web modernas, performantes y centradas en el usuario. Disfruto resolver problemas complejos de arquitectura, implementar funcionalidades avanzadas y crear interfaces atractivas.
            </p>
            <p>
              Busco oportunidades para aplicar mis conocimientos técnicos en entornos profesionales y contribuir al desarrollo de soluciones de software de calidad.
            </p>
          </div>
          <div className="flex items-center justify-center">
            <div className="w-64 h-64 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center shadow-2xl">
              <span className="text-6xl font-black text-white">MG</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

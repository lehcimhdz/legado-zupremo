import { motion, useReducedMotion } from 'framer-motion';
import { Music2, Waves, Layers, Mic2, type LucideIcon } from 'lucide-react';

type Card = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const CARDS: Card[] = [
  {
    icon: Music2,
    title: 'Norteño clásico',
    description:
      'Los temas de siempre, los que la raza canta de memoria. Acordeón al frente, bajo sexto y compás cumbiero o ranchero.',
  },
  {
    icon: Waves,
    title: 'Huapango',
    description:
      'El zapateado del norte. Ritmo, repique y violín cuando hace falta. Para quien le gusta sentir el piso.',
  },
  {
    icon: Layers,
    title: 'Popurrís',
    description:
      'Mezclas con los grandes —Invasores de Nuevo León entre ellos—. Tres, cuatro temas pegados sin perder el hilo.',
  },
  {
    icon: Mic2,
    title: 'Sesiones en vivo',
    description:
      'Formato acústico para reuniones íntimas o equipo completo para plazas y salones. Tocamos para el evento, no al revés.',
  },
];

export function Repertorio() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="repertorio"
      className="relative overflow-hidden border-t border-leather-700/40 bg-ink-800 px-6 py-24 sm:py-28"
    >
      <div aria-hidden="true" className="grain-overlay pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-eyebrow text-brass-300">
            Repertorio
          </p>
          <h2 className="mt-3 font-display text-4xl tracking-wide text-bone sm:text-5xl md:text-6xl">
            Lo que tocamos en vivo
          </h2>
          <p className="mt-4 text-pretty text-bone-200/80">
            Cuatro formas de prender un evento. Las acomodamos según la ocasión, el espacio y el
            ánimo del público.
          </p>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.li
                key={card.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="group relative flex flex-col rounded-2xl border border-brass/15 bg-leather-800/70 p-6 transition hover:-translate-y-1 hover:border-brass/60 hover:shadow-xl hover:shadow-black/40"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-brass/30 bg-ink/70 text-brass-300 transition group-hover:border-brass group-hover:text-brass">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-2xl tracking-wide text-bone">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-bone-200/80">{card.description}</p>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

import { motion, useReducedMotion } from 'framer-motion';
import { Music2, Waves, Layers, Mic2, type LucideIcon } from 'lucide-react';
import { CornerOrnament, RibbonLine, StarConcho } from '@/components/Ornament';

type Card = {
  icon: LucideIcon;
  title: string;
  description: string;
  label: string;
};

const CARDS: Card[] = [
  {
    icon: Music2,
    title: 'Norteño clásico',
    label: 'I',
    description:
      'Los temas de siempre, los que la raza canta de memoria. Acordeón al frente, bajo sexto y compás cumbiero o ranchero.',
  },
  {
    icon: Waves,
    title: 'Huapango',
    label: 'II',
    description:
      'El zapateado del norte. Ritmo, repique y violín cuando hace falta. Para quien le gusta sentir el piso.',
  },
  {
    icon: Layers,
    title: 'Popurrís',
    label: 'III',
    description:
      'Mezclas con los grandes —Invasores de Nuevo León entre ellos—. Tres, cuatro temas pegados sin perder el hilo.',
  },
  {
    icon: Mic2,
    title: 'Sesiones en vivo',
    label: 'IV',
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
      <div
        aria-hidden="true"
        className="halftone-bg pointer-events-none absolute inset-0 opacity-30 [mask-image:linear-gradient(180deg,transparent,#000_30%,#000_70%,transparent)]"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Encabezado con ribbon */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-eyebrow text-brass-300">
            Repertorio
          </p>
          <div className="mt-3 flex items-center justify-center gap-3 text-brass-300/70">
            <RibbonLine className="h-2 w-16" />
            <StarConcho
              className={`h-5 w-5 ${prefersReducedMotion ? '' : 'animate-spin-slow'}`}
            />
            <RibbonLine className="h-2 w-16" />
          </div>
          <h2
            aria-label="Lo que tocamos en vivo"
            className="mt-4 font-display text-4xl tracking-wide text-bone sm:text-5xl md:text-6xl"
          >
            Lo que tocamos
            <span className="block bg-gradient-to-r from-brass-200 to-brass-500 bg-clip-text text-transparent">
              en vivo
            </span>
          </h2>
          <p className="mt-4 text-pretty text-bone-200/80">
            Cuatro formas de prender un evento. Las acomodamos según la ocasión, el espacio y el
            ánimo del público.
          </p>
        </div>

        {/* Cards tipo carta de cantina */}
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.li
                key={card.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="hover-tilt group relative flex h-full flex-col overflow-hidden rounded-2xl border border-brass/25 bg-gradient-to-b from-leather-800/95 via-leather-800/80 to-ink-800 p-6 hover:border-brass/70 hover:shadow-brass-glow"
              >
                {/* Esquinas ornamentadas */}
                <CornerOrnament className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-brass-300/70" />
                <CornerOrnament className="pointer-events-none absolute right-2.5 top-2.5 h-4 w-4 -scale-x-100 text-brass-300/70" />
                <CornerOrnament className="pointer-events-none absolute bottom-2.5 left-2.5 h-4 w-4 -scale-y-100 text-brass-300/70" />
                <CornerOrnament className="pointer-events-none absolute bottom-2.5 right-2.5 h-4 w-4 -scale-100 text-brass-300/70" />

                {/* Número/letra romana fantasma */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-4 -right-2 select-none font-display text-[9rem] leading-none text-brass-300/[0.07] transition-all duration-500 group-hover:text-brass-300/[0.16] group-hover:-rotate-3"
                >
                  {card.label}
                </span>

                {/* Header label */}
                <div className="relative flex items-center justify-between">
                  <span className="font-display text-xs uppercase tracking-[0.35em] text-brass-300/70">
                    Carta {card.label}
                  </span>
                  <StarConcho className="h-3.5 w-3.5 text-brass-300/50" />
                </div>

                {/* Icono enmarcado */}
                <div className="relative mt-5 inline-flex h-14 w-14 items-center justify-center">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-xl border border-brass/40 bg-ink/70 transition group-hover:border-brass group-hover:bg-ink"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-xl bg-gradient-to-br from-brass/20 to-transparent opacity-0 transition duration-500 group-hover:opacity-100"
                  />
                  <Icon
                    className="relative h-6 w-6 text-brass-300 transition duration-500 group-hover:text-brass-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="relative mt-5 font-display text-2xl tracking-wide text-bone transition group-hover:text-brass-200">
                  {card.title}
                </h3>
                <p className="relative mt-3 text-sm leading-relaxed text-bone-200/80">
                  {card.description}
                </p>

                {/* Línea inferior */}
                <div
                  aria-hidden="true"
                  className="relative mt-5 h-px w-12 bg-brass-300/40 transition-all duration-500 group-hover:w-24 group-hover:bg-brass-300"
                />
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

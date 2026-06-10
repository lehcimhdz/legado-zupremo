import { motion, useReducedMotion } from 'framer-motion';
import { band } from '@/data/band';

type Milestone = { year: string; title: string; body: string };

const MILESTONES: Milestone[] = [
  {
    year: '1999',
    title: 'Se funda el grupo',
    body: '25 de noviembre, en Tultitlán de Mariano Escobedo, Estado de México.',
  },
  {
    year: '2000s',
    title: 'Plazas y fiestas patronales',
    body: 'Rodaje constante en el centro del país, construyendo repertorio y oficio.',
  },
  {
    year: '2010s',
    title: 'Repertorio consolidado',
    body: 'Norteño, huapango y popurrís bien plantados. La banda que la raza ya reconoce.',
  },
  {
    year: '2024',
    title: 'Llegada digital',
    body: 'Canal de YouTube activo con los primeros videos —incluido el texanito en huapango—.',
  },
];

export function Bio() {
  const prefersReducedMotion = useReducedMotion();
  const initial = prefersReducedMotion ? false : { opacity: 0, y: 24 };

  return (
    <section
      id="bio"
      className="relative overflow-hidden border-t border-leather-700/40 bg-leather-800 px-6 py-24 sm:py-28"
    >
      <div aria-hidden="true" className="grain-overlay pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-6xl gap-14 md:grid-cols-[1.1fr_1fr] md:items-start md:gap-20">
        <motion.div
          initial={initial}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="order-2 md:order-1"
        >
          <p className="text-xs font-semibold uppercase tracking-eyebrow text-brass-300">
            La banda
          </p>
          <h2 className="mt-3 font-display text-4xl tracking-wide text-bone sm:text-5xl md:text-6xl">
            Norteño de raíz, hecho en Tultitlán
          </h2>

          <div className="mt-8 space-y-5 text-pretty text-base leading-relaxed text-bone-200/85 sm:text-lg">
            {band.description.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-4 sm:max-w-md">
            <div className="rounded-lg border border-brass/20 bg-ink/60 px-4 py-3">
              <dt className="text-[10px] uppercase tracking-[0.25em] text-brass-300">Origen</dt>
              <dd className="mt-1 text-sm text-bone">{band.originShort}</dd>
            </div>
            <div className="rounded-lg border border-brass/20 bg-ink/60 px-4 py-3">
              <dt className="text-[10px] uppercase tracking-[0.25em] text-brass-300">Desde</dt>
              <dd className="mt-1 text-sm text-bone">25 nov {band.foundingYear}</dd>
            </div>
          </dl>
        </motion.div>

        <motion.ol
          initial={initial}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative order-1 ml-2 border-l-2 border-brass/25 pl-8 md:order-2 md:mt-16"
          aria-label="Línea de tiempo del grupo"
        >
          {MILESTONES.map((m, i) => (
            <li key={m.year} className={i === 0 ? '' : 'mt-10'}>
              <span
                aria-hidden="true"
                className="absolute -left-[11px] mt-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-brass/40 bg-ink"
              >
                <span className="h-2 w-2 rounded-full bg-brass-300" />
              </span>
              <p className="font-display text-3xl leading-none tracking-wide text-brass-300">
                {m.year}
              </p>
              <p className="mt-2 font-semibold text-bone">{m.title}</p>
              <p className="mt-1 text-sm text-bone-200/75">{m.body}</p>
            </li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}

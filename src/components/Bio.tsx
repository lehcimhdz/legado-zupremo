import { motion, useReducedMotion } from 'framer-motion';
import { band } from '@/data/band';

type Pillar = { kicker: string; title: string; body: string };

const PILLARS: Pillar[] = [
  {
    kicker: 'Raíz',
    title: 'Norteño de verdad',
    body: 'Bajo sexto y acordeón al frente. El sello que la gente reconoce desde los primeros acordes.',
  },
  {
    kicker: 'Repertorio',
    title: 'Para todo público',
    body: 'Norteño clásico, huapango bien plantado y popurrís de los grandes. Acomodamos según la ocasión.',
  },
  {
    kicker: 'Oficio',
    title: 'Rodaje en escena',
    body: 'Plazas, salones y fiestas patronales del centro del país. La banda que la raza ya reconoce.',
  },
  {
    kicker: 'Compromiso',
    title: 'Tocamos para tu evento',
    body: 'No al revés. Respeto al horario, al público y a la fiesta. Música de verdad, sin atajos.',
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
              <dt className="text-[10px] uppercase tracking-[0.25em] text-brass-300">Género</dt>
              <dd className="mt-1 text-sm text-bone">Norteño y huapango</dd>
            </div>
          </dl>
        </motion.div>

        <motion.ul
          initial={initial}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="order-1 grid gap-4 sm:grid-cols-2 md:order-2 md:mt-16"
          aria-label="Sello del grupo"
        >
          {PILLARS.map((p) => (
            <li
              key={p.title}
              className="rounded-2xl border border-brass/15 bg-ink/50 p-5 transition hover:border-brass/40"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-brass-300">
                {p.kicker}
              </p>
              <p className="mt-3 font-display text-2xl tracking-wide text-bone">{p.title}</p>
              <p className="mt-2 text-sm text-bone-200/75">{p.body}</p>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

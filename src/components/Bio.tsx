import { motion, useReducedMotion } from 'framer-motion';
import { CornerOrnament, StarConcho } from '@/components/Ornament';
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
      {/* Grain + halftone */}
      <div aria-hidden="true" className="grain-overlay pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="dot-grid-bg pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,#000_30%,transparent_85%)]"
      />

      {/* Concho gigante decorativo de fondo */}
      <StarConcho
        aria-hidden="true"
        className={`pointer-events-none absolute -right-32 -top-24 h-[28rem] w-[28rem] text-brass-300/[0.06] ${prefersReducedMotion ? '' : 'animate-spin-slow'}`}
      />

      <div className="relative mx-auto grid max-w-6xl gap-14 md:grid-cols-[1.1fr_1fr] md:items-start md:gap-20">
        <motion.div
          initial={initial}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="order-2 md:order-1"
        >
          <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-eyebrow text-brass-300">
            <span className="h-px w-6 bg-brass-300/60" />
            La banda
          </div>
          <h2
            aria-label="Norteño de raíz, hecho en Tultitlán"
            className="mt-3 font-display text-4xl tracking-wide text-bone sm:text-5xl md:text-6xl"
          >
            Norteño de raíz,
            <span className="block bg-gradient-to-r from-brass-200 to-brass-500 bg-clip-text text-transparent">
              hecho en Tultitlán
            </span>
          </h2>

          <div className="mt-8 space-y-5 text-pretty text-base leading-relaxed text-bone-200/85 sm:text-lg">
            {band.description.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-4 sm:max-w-md">
            <div className="group relative overflow-hidden rounded-xl border border-brass/25 bg-ink/60 px-4 py-3 transition hover:border-brass/60">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brass/10 to-transparent opacity-0 transition group-hover:opacity-100"
              />
              <dt className="text-[10px] uppercase tracking-[0.25em] text-brass-300">Origen</dt>
              <dd className="mt-1 text-sm text-bone">{band.originShort}</dd>
            </div>
            <div className="group relative overflow-hidden rounded-xl border border-brass/25 bg-ink/60 px-4 py-3 transition hover:border-brass/60">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brass/10 to-transparent opacity-0 transition group-hover:opacity-100"
              />
              <dt className="text-[10px] uppercase tracking-[0.25em] text-brass-300">Género</dt>
              <dd className="mt-1 text-sm text-bone">Norteño y huapango</dd>
            </div>
          </dl>
        </motion.div>

        <motion.ul
          initial={initial}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="order-1 grid gap-4 sm:grid-cols-2 md:order-2 md:mt-16"
          aria-label="Sello del grupo"
        >
          {PILLARS.map((p, i) => (
            <motion.li
              key={p.title}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="hover-tilt group relative overflow-hidden rounded-2xl border border-brass/20 bg-ink/55 p-5 hover:border-brass/60 hover:shadow-brass-glow"
            >
              {/* Esquinas ornamentadas */}
              <CornerOrnament className="pointer-events-none absolute left-2 top-2 h-4 w-4 text-brass-300/60" />
              <CornerOrnament className="pointer-events-none absolute right-2 top-2 h-4 w-4 -scale-x-100 text-brass-300/60" />
              <CornerOrnament className="pointer-events-none absolute bottom-2 left-2 h-4 w-4 -scale-y-100 text-brass-300/60" />
              <CornerOrnament className="pointer-events-none absolute bottom-2 right-2 h-4 w-4 -scale-100 text-brass-300/60" />

              {/* Número fantasma de fondo */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 -right-2 font-display text-[6rem] leading-none text-brass-300/[0.08] transition group-hover:text-brass-300/[0.14]"
              >
                {String(i + 1).padStart(2, '0')}
              </span>

              <div className="relative">
                <div className="flex items-center gap-2">
                  <span className="font-display text-xs text-brass-300/80">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="h-px w-6 bg-brass-300/40" />
                  <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-brass-300">
                    {p.kicker}
                  </p>
                </div>
                <p className="mt-3 font-display text-2xl tracking-wide text-bone">{p.title}</p>
                <p className="mt-2 text-sm text-bone-200/75">{p.body}</p>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

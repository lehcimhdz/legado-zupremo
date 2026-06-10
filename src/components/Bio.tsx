import { motion, useReducedMotion } from 'framer-motion';
import { band } from '@/data/band';

export function Bio() {
  const prefersReducedMotion = useReducedMotion();
  const initial = prefersReducedMotion ? false : { opacity: 0, y: 24 };

  return (
    <section id="bio" className="border-t border-leather-700/40 bg-leather-800 px-6 py-24 sm:py-28">
      <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-[minmax(0,1fr)_1.4fr] md:items-start md:gap-16">
        <motion.div
          initial={initial}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl border border-brass/30 bg-leather-700 shadow-2xl shadow-black/50"
        >
          {/* TODO: replace with a real band photo placed in public/bio.jpg */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(200,155,60,0.25),transparent_60%),radial-gradient(circle_at_70%_80%,rgba(122,28,28,0.35),transparent_55%)]" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <span className="block font-display text-3xl text-brass">L · Z</span>
              <span className="mt-2 block text-xs uppercase tracking-[0.4em] text-bone-200/70">
                {band.foundingYear}
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={initial}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="space-y-6"
        >
          <p className="text-xs font-medium uppercase tracking-[0.4em] text-brass">La banda</p>
          <h2 className="font-display text-3xl text-bone sm:text-4xl md:text-5xl">
            Norteño de raíz, hecho en Tultitlán
          </h2>
          <div className="space-y-5 text-pretty text-base leading-relaxed text-bone-200 sm:text-lg">
            {band.description.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>

          <dl className="grid grid-cols-2 gap-4 pt-6 sm:max-w-md">
            <div className="rounded-lg border border-brass/20 bg-ink/60 px-4 py-3">
              <dt className="text-[10px] uppercase tracking-[0.25em] text-brass">Origen</dt>
              <dd className="mt-1 text-sm text-bone">{band.originShort}</dd>
            </div>
            <div className="rounded-lg border border-brass/20 bg-ink/60 px-4 py-3">
              <dt className="text-[10px] uppercase tracking-[0.25em] text-brass">Desde</dt>
              <dd className="mt-1 text-sm text-bone">25 nov {band.foundingYear}</dd>
            </div>
          </dl>
        </motion.div>
      </div>
    </section>
  );
}

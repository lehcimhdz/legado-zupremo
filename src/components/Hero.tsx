import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, Play } from 'lucide-react';
import { YoutubeIcon } from '@/components/icons';
import { band } from '@/data/band';
import { videos } from '@/data/videos';

function yearsActive(foundingYear: number): number {
  return Math.max(0, new Date().getFullYear() - foundingYear);
}

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const initial = prefersReducedMotion ? false : { opacity: 0, y: 24 };
  const animate = prefersReducedMotion ? undefined : { opacity: 1, y: 0 };
  const years = yearsActive(band.foundingYear);

  const stats: Array<{ value: string; label: string }> = [
    { value: `${years}+`, label: 'años en escena' },
    { value: 'Tultitlán', label: 'Estado de México' },
    { value: 'Norteño', label: '+ Huapango' },
    { value: `${videos.length}`, label: 'videos en YouTube' },
  ];

  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-norteno-gradient px-6 pb-20 pt-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_45%_at_50%_42%,rgba(228,196,119,0.18),transparent_70%),radial-gradient(ellipse_at_bottom,rgba(122,28,28,0.28),transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="grain-overlay pointer-events-none absolute inset-0 -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-black"
      />

      <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <motion.p
          initial={initial}
          animate={animate}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-eyebrow text-brass-300"
        >
          <span className="h-px w-8 bg-brass-300/60" aria-hidden="true" />
          Norteño · Tultitlán · EdoMex
          <span className="h-px w-8 bg-brass-300/60" aria-hidden="true" />
        </motion.p>

        <motion.h1
          initial={initial}
          animate={animate}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="text-balance font-display font-normal leading-[0.92] text-bone drop-shadow-[0_4px_30px_rgba(0,0,0,0.7)]"
          style={{ fontSize: 'clamp(3.5rem, 12vw, 9rem)', letterSpacing: '0.01em' }}
        >
          {band.name}
        </motion.h1>

        <motion.p
          initial={initial}
          animate={animate}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-6 max-w-2xl text-pretty text-base text-bone-200 sm:text-lg md:text-xl"
        >
          Desde {band.foundingYear} tocando para la raza. Norteño, huapango y popurrís —con el sabor
          del bajo sexto y el acordeón bien plantados.
        </motion.p>

        <motion.div
          initial={initial}
          animate={animate}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:gap-4"
        >
          <a
            href="#videos"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brass px-7 py-3 text-sm font-bold uppercase tracking-[0.2em] text-ink transition hover:bg-brass-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass-300"
          >
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            Ver videos
          </a>
          <a
            href={band.social.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-brass/50 px-7 py-3 text-sm font-bold uppercase tracking-[0.2em] text-bone transition hover:border-brass-300 hover:bg-brass/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass-300"
          >
            <YoutubeIcon className="h-4 w-4" />
            Suscríbete
          </a>
        </motion.div>

        <motion.dl
          initial={initial}
          animate={animate}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 grid w-full max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-brass/15 bg-brass/15 sm:grid-cols-4"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col items-center justify-center bg-ink-900/95 px-3 py-5"
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-3xl leading-none tracking-wide text-brass-300 sm:text-4xl">
                {s.value}
              </dd>
              <p className="mt-2 text-[10px] uppercase tracking-[0.25em] text-bone-200/70">
                {s.label}
              </p>
            </div>
          ))}
        </motion.dl>
      </div>

      <a
        href="#bio"
        aria-label="Ir a la siguiente sección"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-brass-300/70 transition hover:text-brass-300 md:inline-flex"
      >
        {prefersReducedMotion ? (
          <ChevronDown className="h-6 w-6" aria-hidden="true" />
        ) : (
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex"
          >
            <ChevronDown className="h-6 w-6" aria-hidden="true" />
          </motion.span>
        )}
      </a>
    </section>
  );
}

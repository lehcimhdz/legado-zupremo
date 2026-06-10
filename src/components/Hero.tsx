import { motion, useReducedMotion } from 'framer-motion';
import { Play } from 'lucide-react';
import { YoutubeIcon } from '@/components/icons';
import { band } from '@/data/band';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const initial = prefersReducedMotion ? false : { opacity: 0, y: 24 };
  const animate = prefersReducedMotion ? undefined : { opacity: 1, y: 0 };

  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-norteno-gradient px-6 py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(200,155,60,0.18),transparent_55%),radial-gradient(ellipse_at_bottom,rgba(122,28,28,0.25),transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-b from-transparent to-black"
      />

      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <motion.p
          initial={initial}
          animate={animate}
          transition={{ duration: 0.6 }}
          className="mb-4 text-xs font-medium uppercase tracking-[0.4em] text-brass"
        >
          Norteño · Tultitlán · {band.foundingYear}
        </motion.p>

        <motion.h1
          initial={initial}
          animate={animate}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="text-balance font-display text-5xl font-bold leading-[1.05] text-bone drop-shadow-[0_2px_24px_rgba(0,0,0,0.6)] sm:text-6xl md:text-7xl lg:text-8xl"
        >
          {band.name}
        </motion.h1>

        <motion.p
          initial={initial}
          animate={animate}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-6 max-w-2xl text-pretty text-lg text-bone-200 md:text-xl"
        >
          {band.tagline}. Música norteña con sabor a huapango, hecha para que la fiesta no pare.
        </motion.p>

        <motion.div
          initial={initial}
          animate={animate}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:gap-4"
        >
          <a
            href="#videos"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brass px-7 py-3 text-sm font-semibold uppercase tracking-wider text-ink transition hover:bg-brass-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass"
          >
            <Play className="h-4 w-4" aria-hidden="true" />
            Ver videos
          </a>
          <a
            href={band.social.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-brass/60 px-7 py-3 text-sm font-semibold uppercase tracking-wider text-bone transition hover:border-brass hover:bg-brass/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass"
          >
            <YoutubeIcon className="h-4 w-4" />
            Suscríbete en YouTube
          </a>
        </motion.div>
      </div>
    </section>
  );
}

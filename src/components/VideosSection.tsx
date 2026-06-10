import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { VideoCard } from '@/components/VideoCard';
import { RibbonLine, StarConcho } from '@/components/Ornament';
import { Marquee } from '@/components/Marquee';
import { band } from '@/data/band';
import { videos } from '@/data/videos';

export function VideosSection() {
  const prefersReducedMotion = useReducedMotion();
  const [featured, ...rest] = videos;

  return (
    <section id="videos" className="relative overflow-hidden bg-ink px-6 py-24 sm:py-28">
      {/* Background mega text marquee — extra cinemático */}
      <Marquee
        items={['CANAL · YOUTUBE', '@LEGADOZUPREMO', 'EN VIVO', 'NORTEÑO']}
        variant="mega"
        speed="slow"
        className="absolute inset-x-0 top-6 -z-10"
      />

      <div aria-hidden="true" className="grain-overlay pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-6xl">
        {/* Header con ribbon */}
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.4em] text-brass-300">Videos</p>
            <div className="mt-3 flex items-center gap-3 text-brass-300/70">
              <RibbonLine className="h-2 w-16" />
              <StarConcho
                className={`h-5 w-5 ${prefersReducedMotion ? '' : 'animate-spin-slow'}`}
              />
            </div>
            <h2
              aria-label="Lo último en el canal"
              className="mt-4 font-display text-3xl text-bone sm:text-4xl md:text-5xl"
            >
              Lo último en
              <span className="block bg-gradient-to-r from-brass-200 to-brass-500 bg-clip-text text-transparent">
                el canal
              </span>
            </h2>
            <p className="mt-3 max-w-xl text-bone-200/80">
              Huapango, popurrís y sesiones en vivo. Toca cualquiera para verlo en YouTube.
            </p>
          </div>
          <a
            href={band.social.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="shine-button ring-brass group inline-flex items-center gap-2 self-start rounded-full border border-brass/60 bg-ink/40 px-5 py-2 text-sm font-medium text-bone backdrop-blur transition hover:border-brass hover:bg-brass/10 sm:self-end"
          >
            Ver canal
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Featured + grid layout */}
        {featured && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="mb-8 grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-stretch"
          >
            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute -top-3 left-4 z-10 inline-flex items-center gap-2 rounded-full border border-brass-300/40 bg-ink-900 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.3em] text-brass-300"
              >
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brass-300" />
                Destacado
              </span>
              <div className="hover-tilt rounded-2xl ring-1 ring-brass/30 transition hover:ring-brass/70">
                <VideoCard video={featured} />
              </div>
            </div>
            {rest[0] && (
              <div className="hover-tilt rounded-2xl ring-1 ring-brass/20 transition hover:ring-brass/60">
                <VideoCard video={rest[0]} />
              </div>
            )}
          </motion.div>
        )}

        {rest.length > 1 && (
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.slice(1).map((video, i) => (
              <motion.li
                key={video.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="hover-tilt rounded-xl ring-1 ring-brass/15 transition hover:ring-brass/60"
              >
                <VideoCard video={video} />
              </motion.li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

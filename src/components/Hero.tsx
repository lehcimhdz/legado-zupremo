import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, Play } from 'lucide-react';
import { YoutubeIcon } from '@/components/icons';
import { SplitText } from '@/components/SplitText';
import { Marquee } from '@/components/Marquee';
import { LogoMark, RibbonLine, SoundWaves } from '@/components/Ornament';
import { band } from '@/data/band';

const TICKER = [
  'NORTEÑO',
  'TULTITLÁN',
  'BAJO SEXTO',
  'ACORDEÓN',
  'HUAPANGO',
  'POPURRÍS',
  'PARA LA RAZA',
  'EN VIVO',
];

const STATS: Array<{ value: string; label: string }> = [
  { value: 'Tultitlán', label: 'Estado de México' },
  { value: 'Norteño', label: 'Bajo sexto y acordeón' },
  { value: 'Huapango', label: 'Y popurrís de los grandes' },
  { value: 'En vivo', label: 'Plazas, salones y fiestas' },
];

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [spot, setSpot] = useState<{ x: number; y: number }>({ x: 50, y: 42 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const el = sectionRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setSpot({ x, y });
    };
    el.addEventListener('mousemove', onMove);
    return () => el.removeEventListener('mousemove', onMove);
  }, [prefersReducedMotion]);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative isolate flex min-h-screen flex-col justify-between overflow-hidden bg-norteno-gradient pt-28"
    >
      {/* Foto grupal de fondo — desaturada, opacity baja, con mask suave */}
      <img
        aria-hidden="true"
        src="/images/banda-cover.webp"
        alt=""
        loading="eager"
        decoding="async"
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full select-none object-cover object-center opacity-25 mix-blend-luminosity [mask-image:radial-gradient(ellipse_70%_60%_at_50%_45%,#000_30%,transparent_85%)]"
      />

      {/* Spotlight que sigue el cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 transition-[background] duration-300"
        style={{
          background: `radial-gradient(ellipse 55% 38% at ${spot.x}% ${spot.y}%, rgba(228,196,119,0.22), transparent 65%)`,
        }}
      />

      {/* Glow base norteño */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom,rgba(122,28,28,0.32),transparent_60%)]"
      />

      {/* Halftone radial sutil arriba */}
      <div
        aria-hidden="true"
        className="halftone-bg pointer-events-none absolute inset-0 -z-10 opacity-30 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_42%,#000_30%,transparent_75%)]"
      />

      {/* Grain + scanlines */}
      <div
        aria-hidden="true"
        className="grain-overlay pointer-events-none absolute inset-0 -z-10"
      />
      <div
        aria-hidden="true"
        className="scanlines pointer-events-none absolute inset-0 -z-10"
      />

      {/* Vignette inferior */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-b from-transparent via-black/40 to-black"
      />

      {/* Sello concho giratorio en esquina (decorativo) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-28 hidden md:block lg:right-12"
      >
        <div className="relative h-28 w-28 lg:h-36 lg:w-36">
          <LogoMark className="h-full w-full opacity-30" />
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="font-display text-[10px] tracking-[0.45em] text-brass-300/60">
              EST · MX
            </p>
          </div>
        </div>
      </div>

      {/* Contenedor principal */}
      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-6 pb-12 pt-8 text-center sm:pt-12">
        {/* Eyebrow con líneas */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-4 text-[0.65rem] font-semibold uppercase tracking-eyebrow text-brass-300 sm:text-[0.75rem]"
        >
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-brass-300/70" />
          <span>Norteño · Tultitlán · EdoMex</span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-brass-300/70" />
        </motion.p>

        {/* Outline sub-título por encima */}
        <p
          aria-hidden="true"
          className="text-outline mb-1 font-display text-lg tracking-[0.5em] sm:text-xl"
        >
          PRESENTAMOS
        </p>

        {/* Nombre colosal con split-letter */}
        <h1
          aria-label={band.name}
          className="text-balance font-display font-normal leading-[0.88] text-bone text-brass-glow"
          style={{ fontSize: 'clamp(3.75rem, 14vw, 11rem)', letterSpacing: '0.005em' }}
        >
          <SplitText text="LEGADO" delay={0.1} stagger={0.05} className="block" />
          <SplitText
            text="ZUPREMO"
            delay={0.45}
            stagger={0.05}
            className="block bg-gradient-to-b from-brass-200 via-brass-300 to-brass-600 bg-clip-text text-transparent"
          />
        </h1>

        {/* Ribbon con concho debajo del título */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scaleX: 0.6 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.7, delay: 1.0 }}
          className="mt-6 flex items-center justify-center gap-4 text-brass-300/80"
        >
          <RibbonLine className="h-2 w-24 sm:w-32" />
          <LogoMark className="h-7 w-7" />
          <RibbonLine className="h-2 w-24 sm:w-32" />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.15 }}
          className="mt-6 max-w-2xl text-pretty text-base text-bone-200 sm:text-lg md:text-xl"
        >
          Tocamos para la raza. Norteño, huapango y popurrís —con el sabor del bajo sexto y el
          acordeón bien plantados.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.3 }}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:gap-4"
        >
          <a
            href="#videos"
            className="shine-button group ring-brass inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-b from-brass-300 to-brass-500 px-7 py-3 text-sm font-bold uppercase tracking-[0.2em] text-ink shadow-[0_10px_30px_-10px_rgba(228,196,119,0.6)] transition hover:shadow-[0_18px_40px_-12px_rgba(228,196,119,0.8)]"
          >
            <Play className="h-4 w-4 fill-current transition-transform group-hover:scale-110" aria-hidden="true" />
            Ver videos
          </a>
          <a
            href={band.social.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="ring-brass group inline-flex items-center justify-center gap-2 rounded-full border border-brass/50 bg-ink/40 px-7 py-3 text-sm font-bold uppercase tracking-[0.2em] text-bone backdrop-blur transition hover:border-brass-300 hover:bg-brass/10"
          >
            <YoutubeIcon className="h-4 w-4 transition-transform group-hover:scale-110" />
            Suscríbete
          </a>
        </motion.div>

        {/* Onda de sonido decorativa entre CTA y stats */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.6 }}
          aria-hidden="true"
          className="mt-10 hidden text-brass-300/35 md:block"
        >
          <SoundWaves className={`h-10 w-72 ${prefersReducedMotion ? '' : 'animate-float'}`} />
        </motion.div>

        {/* Stats con dot-grid de fondo */}
        <motion.dl
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.7 }}
          className="dot-grid-bg relative mt-12 grid w-full max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-brass/20 bg-brass/15 shadow-deep sm:grid-cols-4"
        >
          {/* Esquinas ornamentadas */}
          <span className="pointer-events-none absolute left-2 top-2 z-10 h-3 w-3 border-l border-t border-brass-300/70" />
          <span className="pointer-events-none absolute right-2 top-2 z-10 h-3 w-3 border-r border-t border-brass-300/70" />
          <span className="pointer-events-none absolute bottom-2 left-2 z-10 h-3 w-3 border-b border-l border-brass-300/70" />
          <span className="pointer-events-none absolute bottom-2 right-2 z-10 h-3 w-3 border-b border-r border-brass-300/70" />

          {STATS.map((s) => (
            <div
              key={s.label}
              className="group relative flex flex-col items-center justify-center bg-ink-900/92 px-3 py-6 transition hover:bg-ink-900/80"
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-3xl leading-none tracking-wide text-brass-300 transition group-hover:text-brass-200 sm:text-4xl">
                {s.value}
              </dd>
              <p className="mt-2 text-[10px] uppercase tracking-[0.25em] text-bone-200/70">
                {s.label}
              </p>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* Marquee inferior — la línea de cantina */}
      <Marquee items={TICKER} variant="band" className="border-t-brass-700/60" />

      {/* Scroll indicator */}
      <a
        href="#bio"
        aria-label="Ir a la siguiente sección"
        className="absolute bottom-16 left-1/2 hidden -translate-x-1/2 flex-col items-center text-brass-300/70 transition hover:text-brass-300 md:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.4em]">scroll</span>
        <span className="mt-2 h-8 w-px bg-gradient-to-b from-brass-300/70 to-transparent" />
        {prefersReducedMotion ? (
          <ChevronDown className="mt-1 h-5 w-5" aria-hidden="true" />
        ) : (
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="mt-1 inline-flex"
          >
            <ChevronDown className="h-5 w-5" aria-hidden="true" />
          </motion.span>
        )}
      </a>
    </section>
  );
}

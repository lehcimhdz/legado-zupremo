import { motion, useReducedMotion } from 'framer-motion';
import { CalendarCheck, MessageCircle, Sparkles } from 'lucide-react';
import { CornerOrnament, RibbonLine, StarConcho } from '@/components/Ornament';
import { events } from '@/data/events';
import { band, whatsappUrl } from '@/data/band';

const PILLARS = [
  {
    icon: MessageCircle,
    title: 'Respuesta personal',
    body: 'Contestamos nosotros, sin intermediarios ni call center.',
  },
  {
    icon: Sparkles,
    title: 'Propuesta a la medida',
    body: 'Acoplamos repertorio, horario y formato a tu evento.',
  },
  {
    icon: CalendarCheck,
    title: 'Centro del país',
    body: 'Plazas, salones y fiestas patronales — desde EdoMex.',
  },
];

export function EventsPlaceholder() {
  const prefersReducedMotion = useReducedMotion();
  const wa = whatsappUrl('Hola Legado Zupremo, me interesa apartar fecha para mi evento.');

  if (events.length > 0) {
    return (
      <section
        id="eventos"
        className="relative overflow-hidden border-t border-leather-700/40 bg-leather-800 px-6 py-24 sm:py-28"
      >
        <div aria-hidden="true" className="grain-overlay pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-5xl">
          <h2 className="font-display text-3xl text-bone sm:text-4xl md:text-5xl">
            Próximas fechas
          </h2>
          <ul className="mt-8 divide-y divide-brass/15">
            {events.map((event) => (
              <li
                key={`${event.date}-${event.venue}`}
                className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-sm uppercase tracking-wider text-brass">{event.date}</p>
                  <p className="font-display text-xl text-bone">{event.venue}</p>
                  <p className="text-sm text-bone-200/80">{event.city}</p>
                </div>
                {event.ticketUrl && (
                  <a
                    href={event.ticketUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-brass px-5 py-2 text-sm font-semibold text-ink hover:bg-brass-400"
                  >
                    Boletos
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section
      id="eventos"
      className="relative overflow-hidden border-t border-leather-700/40 bg-leather-800 px-6 py-24 sm:py-28"
    >
      <div aria-hidden="true" className="grain-overlay pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="dot-grid-bg pointer-events-none absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,#000_30%,transparent_85%)]"
      />
      <StarConcho
        aria-hidden="true"
        className={`pointer-events-none absolute -left-28 -bottom-20 h-[24rem] w-[24rem] text-brass-300/[0.05] ${prefersReducedMotion ? '' : 'animate-spin-reverse'}`}
      />

      <div className="relative mx-auto max-w-5xl">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-eyebrow text-brass-300">
            Apartar fecha
          </p>
          <div className="mt-3 flex items-center justify-center gap-3 text-brass-300/70">
            <RibbonLine className="h-2 w-16" />
            <StarConcho
              className={`h-5 w-5 ${prefersReducedMotion ? '' : 'animate-spin-slow'}`}
            />
            <RibbonLine className="h-2 w-16" />
          </div>
          <h2
            aria-label="Tu evento, nuestra siguiente fecha"
            className="mt-4 font-display text-4xl tracking-wide text-bone sm:text-5xl md:text-6xl"
          >
            Tu evento,
            <span className="block bg-gradient-to-r from-brass-200 to-brass-500 bg-clip-text text-transparent">
              nuestra siguiente fecha
            </span>
          </h2>
          <p className="mt-5 text-pretty text-bone-200/85 sm:text-lg">
            No publicamos calendario abierto: apartamos cada fecha directo con quien contrata.
            Si traes evento en mente, ya somos un sí —cuéntanos y armamos propuesta.
          </p>
        </div>

        {/* Ticket card */}
        <motion.article
          initial={prefersReducedMotion ? false : { opacity: 0, y: 30, rotate: -1 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative isolate mx-auto mt-14 max-w-3xl"
        >
          {/* Sello stamp diagonal */}
          <div
            aria-hidden="true"
            className="absolute -right-3 -top-4 z-20 hidden -rotate-12 sm:block"
          >
            <div className="rounded-md border-[3px] border-brass-300/80 bg-ink/80 px-4 py-2 text-center shadow-cantina">
              <p className="font-display text-2xl tracking-[0.18em] text-brass-300">
                APARTA YA
              </p>
              <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-brass-300/80">
                fechas limitadas
              </p>
            </div>
          </div>

          {/* Cuerpo del ticket */}
          <div className="relative grid overflow-hidden rounded-3xl border border-brass/30 bg-gradient-to-br from-leather-700/80 via-leather-800 to-ink-800 shadow-deep md:grid-cols-[1fr_2fr]">
            {/* Esquinas ornamentadas */}
            <CornerOrnament className="pointer-events-none absolute left-3 top-3 z-10 h-5 w-5 text-brass-300/70" />
            <CornerOrnament className="pointer-events-none absolute right-3 top-3 z-10 h-5 w-5 -scale-x-100 text-brass-300/70" />
            <CornerOrnament className="pointer-events-none absolute bottom-3 left-3 z-10 h-5 w-5 -scale-y-100 text-brass-300/70" />
            <CornerOrnament className="pointer-events-none absolute bottom-3 right-3 z-10 h-5 w-5 -scale-100 text-brass-300/70" />

            {/* Stub izquierdo */}
            <div className="relative flex flex-col items-center justify-center border-b border-dashed border-brass/40 bg-ink-900/60 px-6 py-10 md:border-b-0 md:border-r">
              {/* Perforación */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -right-2 hidden w-4 flex-col items-center justify-around md:flex"
              >
                {Array.from({ length: 12 }).map((_, i) => (
                  <span
                    key={i}
                    className="h-2 w-2 rounded-full bg-ink-800"
                    style={{
                      boxShadow:
                        'inset 0 0 0 1px rgba(228,196,119,0.35), 0 0 12px rgba(0,0,0,0.6)',
                    }}
                  />
                ))}
              </div>

              <StarConcho
                className={`h-14 w-14 text-brass-300 ${prefersReducedMotion ? '' : 'animate-spin-slow'}`}
              />
              <p className="mt-4 font-display text-3xl tracking-[0.2em] text-brass-300">
                APARTA
              </p>
              <p className="font-display text-5xl leading-none tracking-wide text-bone">TU FECHA</p>
              <p className="mt-3 text-[10px] uppercase tracking-[0.4em] text-bone-200/60">
                Legado Zupremo
              </p>
            </div>

            {/* Cuerpo principal: pillars + CTAs */}
            <div className="relative px-6 py-10 sm:px-10 sm:py-12">
              <p className="text-[10px] font-semibold uppercase tracking-eyebrow text-brass-300">
                ¿Cómo lo armamos?
              </p>

              <ul className="mt-5 grid gap-4 sm:grid-cols-3">
                {PILLARS.map((p, i) => {
                  const Icon = p.icon;
                  return (
                    <motion.li
                      key={p.title}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.45, delay: 0.15 + i * 0.08 }}
                      className="group flex flex-col gap-2 rounded-xl border border-brass/20 bg-ink/50 p-3 transition hover:border-brass/50 hover:bg-ink/70"
                    >
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-brass/30 bg-ink-900/70 text-brass-300 transition group-hover:border-brass group-hover:text-brass-200">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <p className="font-display text-base leading-tight tracking-wide text-bone">
                        {p.title}
                      </p>
                      <p className="text-xs leading-relaxed text-bone-200/70">{p.body}</p>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#booking"
                  className="shine-button ring-brass inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-b from-brass-300 to-brass-500 px-7 py-3 text-sm font-bold uppercase tracking-[0.2em] text-ink shadow-[0_10px_30px_-10px_rgba(228,196,119,0.7)] transition hover:shadow-[0_14px_36px_-10px_rgba(228,196,119,0.9)]"
                >
                  Solicitar fecha
                </a>
                {wa && (
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ring-brass inline-flex items-center justify-center gap-2 rounded-full border border-brass/50 bg-ink/40 px-6 py-3 text-sm font-bold uppercase tracking-[0.2em] text-bone backdrop-blur transition hover:border-brass-300 hover:bg-brass/10"
                  >
                    WhatsApp directo
                  </a>
                )}
              </div>

              <p className="mt-5 text-xs text-bone-200/55">
                Respondemos personalmente · {band.originShort}
              </p>

              <p className="mt-8 text-[9px] uppercase tracking-[0.45em] text-bone-200/40">
                · norteño · tultitlán · edomex · admite uno ·
              </p>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}

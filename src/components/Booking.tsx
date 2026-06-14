import { motion, useReducedMotion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { CornerOrnament, MiniConcho, RibbonLine } from '@/components/Ornament';
import { band, bookingWhatsappUrl } from '@/data/band';

function WhatsAppIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.198.297-.767.967-.94 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.057 21.785h-.005a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884zm8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.47 3.488z" />
    </svg>
  );
}

export function Booking() {
  const prefersReducedMotion = useReducedMotion();
  const href = bookingWhatsappUrl();

  return (
    <section
      id="booking"
      className="relative overflow-hidden border-t border-leather-700/40 bg-ink px-6 py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(37,211,102,0.10),transparent_55%)]"
      />
      <div aria-hidden="true" className="grain-overlay pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="halftone-bg pointer-events-none absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_70%_80%_at_50%_50%,#000_30%,transparent_90%)]"
      />

      <div className="relative mx-auto max-w-3xl">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-eyebrow text-brass-300">
            Contrataciones
          </p>
          <div className="mt-3 flex items-center justify-center gap-3 text-brass-300/70">
            <RibbonLine className="h-2 w-16" />
            <MiniConcho className="h-5 w-5" />
            <RibbonLine className="h-2 w-16" />
          </div>
          <h2
            aria-label="Llévate al grupo a tu evento"
            className="mt-4 font-display text-4xl tracking-wide text-bone sm:text-5xl md:text-6xl"
          >
            Llévate al grupo
            <span className="block bg-gradient-to-r from-brass-200 to-brass-500 bg-clip-text text-transparent">
              a tu evento
            </span>
          </h2>
          <p className="mt-5 text-pretty text-bone-200/80 sm:text-lg">
            Escríbenos por WhatsApp con los detalles del evento. Te respondemos personalmente.
          </p>
        </div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto mt-12 max-w-xl rounded-3xl border border-brass/30 bg-gradient-to-br from-leather-700/80 via-leather-800/90 to-ink-800 p-8 shadow-deep sm:p-10"
        >
          <CornerOrnament className="pointer-events-none absolute left-3 top-3 h-5 w-5 text-brass-300/70" />
          <CornerOrnament className="pointer-events-none absolute right-3 top-3 h-5 w-5 -scale-x-100 text-brass-300/70" />
          <CornerOrnament className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 -scale-y-100 text-brass-300/70" />
          <CornerOrnament className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 -scale-100 text-brass-300/70" />

          <div className="flex flex-col items-center text-center">
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366]/15 text-[#25D366] ring-1 ring-[#25D366]/40">
              <WhatsAppIcon className="h-8 w-8" />
            </span>
            <p className="mt-5 font-display text-2xl tracking-wide text-bone sm:text-3xl">
              Mándanos un mensaje
            </p>
            <p className="mt-3 text-sm text-bone-200/75 sm:text-base">
              Cuéntanos del evento: fecha, lugar y duración. Armamos propuesta a la medida.
            </p>

            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="shine-button ring-brass group mt-7 inline-flex items-center justify-center gap-3 rounded-full bg-[#25D366] px-8 py-4 text-sm font-bold uppercase tracking-[0.22em] text-ink shadow-[0_14px_36px_-10px_rgba(37,211,102,0.7)] transition hover:bg-[#1ebe57] hover:shadow-[0_18px_44px_-12px_rgba(37,211,102,0.9)] sm:text-base"
            >
              <WhatsAppIcon className="h-5 w-5 transition group-hover:scale-110" />
              Contactar por WhatsApp
            </a>

            <p className="mt-6 flex items-center gap-2 text-xs text-bone-200/55">
              <MapPin className="h-3.5 w-3.5 text-brass-300" aria-hidden="true" />
              Respondemos personalmente · {band.originShort}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

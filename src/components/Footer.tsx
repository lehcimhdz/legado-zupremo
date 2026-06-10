import { Mail, MapPin } from 'lucide-react';
import { SocialBar } from '@/components/SocialBar';
import { band, whatsappUrl } from '@/data/band';

const QUICK_LINKS = [
  { id: 'bio', label: 'La banda' },
  { id: 'repertorio', label: 'Repertorio' },
  { id: 'videos', label: 'Videos' },
  { id: 'eventos', label: 'Eventos' },
  { id: 'booking', label: 'Contacto' },
] as const;

export function Footer() {
  const year = new Date().getFullYear();
  const wa = whatsappUrl('Hola Legado Zupremo, los contacto por una posible fecha.');

  return (
    <footer className="relative overflow-hidden border-t border-brass/15 bg-ink-900 px-6 pb-10 pt-16">
      <div aria-hidden="true" className="grain-overlay pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1.1fr]">
          <div>
            <p className="font-display text-3xl tracking-wide text-brass-300">{band.name}</p>
            <p className="mt-2 max-w-sm text-sm text-bone-200/70">
              Norteño desde {band.originShort}. Tocando para la raza desde {band.foundingYear}.
            </p>
            <SocialBar className="mt-6" size="sm" />
          </div>

          <nav aria-label="Enlaces rápidos">
            <p className="text-[10px] font-semibold uppercase tracking-eyebrow text-brass-300">
              Navegación
            </p>
            <ul className="mt-4 space-y-2">
              {QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-sm text-bone-200/80 transition hover:text-brass-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-eyebrow text-brass-300">
              Contacto
            </p>
            <ul className="mt-4 space-y-3 text-sm text-bone-200/80">
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 flex-none text-brass-300" aria-hidden="true" />
                <a
                  href={`mailto:${band.bookingEmail}`}
                  className="break-all transition hover:text-brass-300"
                >
                  {band.bookingEmail}
                </a>
              </li>
              {wa && (
                <li className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex h-4 w-4 flex-none items-center justify-center text-[#25D366]"
                  >
                    ●
                  </span>
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-brass-300"
                  >
                    WhatsApp directo
                  </a>
                </li>
              )}
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 flex-none text-brass-300" aria-hidden="true" />
                {band.originShort}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col-reverse items-center justify-between gap-4 border-t border-brass/10 pt-6 sm:flex-row">
          <p className="text-xs text-bone-200/55">
            © {year} {band.name}. Todos los derechos reservados.
          </p>
          <p className="text-[10px] uppercase tracking-[0.3em] text-bone-200/40">
            Hecho con orgullo en Tultitlán
          </p>
        </div>
      </div>
    </footer>
  );
}

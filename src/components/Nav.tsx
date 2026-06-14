import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { band, bookingWhatsappUrl } from '@/data/band';

type NavLink = { id: string; label: string };

const LINKS: NavLink[] = [
  { id: 'bio', label: 'La banda' },
  { id: 'repertorio', label: 'Repertorio' },
  { id: 'videos', label: 'Videos' },
  { id: 'eventos', label: 'Eventos' },
  { id: 'booking', label: 'Contacto' },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    const onScroll = () => {
      // Línea de "cursor" un poco abajo del nav fijo.
      const probe = window.scrollY + window.innerHeight * 0.3;
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (nearBottom) {
        setActive(sections[sections.length - 1].id);
        return;
      }
      let current = '';
      for (const s of sections) {
        if (s.offsetTop <= probe) current = s.id;
        else break;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const closeAnd = (id: string) => () => {
    setOpen(false);
    setActive(id);
  };

  return (
    <>
      <a className="skip-link" href="#inicio">
        Saltar al contenido
      </a>

      <header
        className={[
          'fixed inset-x-0 top-0 z-40 transition-all duration-500',
          scrolled
            ? 'border-b border-brass/20 bg-ink/85 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.8)] backdrop-blur-md'
            : 'border-b border-transparent bg-gradient-to-b from-ink/40 to-transparent backdrop-blur-[2px]',
        ].join(' ')}
      >
        <nav
          aria-label="Principal"
          className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
        >
          <a
            href="#inicio"
            aria-label={band.name}
            className="group inline-flex items-center transition hover:opacity-90"
          >
            <img
              src="/images/logo-dorado.webp"
              alt={band.name}
              width={180}
              height={72}
              className="h-10 w-auto select-none drop-shadow-[0_4px_18px_rgba(228,196,119,0.35)] transition-transform duration-700 group-hover:scale-[1.03] sm:h-11"
            />
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {LINKS.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id} className="relative">
                  <a
                    href={`#${link.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={[
                      'relative inline-flex items-center px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] transition',
                      isActive ? 'text-brass-300' : 'text-bone-200/80 hover:text-bone',
                    ].join(' ')}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-3 -bottom-px h-[2px] rounded-full bg-gradient-to-r from-brass-600 via-brass-300 to-brass-600 shadow-[0_0_12px_rgba(228,196,119,0.7)]"
                        transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href={bookingWhatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="shine-button ring-brass hidden rounded-full bg-gradient-to-b from-brass-300 to-brass-500 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-ink shadow-[0_8px_24px_-10px_rgba(228,196,119,0.7)] transition hover:shadow-[0_12px_30px_-10px_rgba(228,196,119,0.9)] md:inline-flex"
          >
            Contrátanos
          </a>

          <button
            type="button"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="ring-brass flex h-10 w-10 items-center justify-center rounded-full border border-brass/40 text-bone transition hover:border-brass hover:bg-brass/10 md:hidden"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </nav>
      </header>

      {open && (
        <div
          id="mobile-nav"
          className="fixed inset-0 z-30 flex flex-col bg-ink/95 px-6 pb-12 pt-24 backdrop-blur md:hidden"
        >
          <div
            aria-hidden="true"
            className="halftone-bg pointer-events-none absolute inset-0 -z-10 opacity-30"
          />
          <ul className="flex flex-col gap-2">
            {LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={closeAnd(link.id)}
                  aria-current={active === link.id ? 'true' : undefined}
                  className={[
                    'block rounded-lg px-4 py-3 font-display text-2xl tracking-wide transition',
                    active === link.id
                      ? 'bg-brass/10 text-brass-300'
                      : 'text-bone hover:bg-leather-700/40',
                  ].join(' ')}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={bookingWhatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="shine-button mt-8 inline-flex items-center justify-center rounded-full bg-gradient-to-b from-brass-300 to-brass-500 px-7 py-4 text-sm font-bold uppercase tracking-[0.2em] text-ink shadow-[0_10px_30px_-10px_rgba(228,196,119,0.7)]"
          >
            Apartar por WhatsApp
          </a>
        </div>
      )}
    </>
  );
}

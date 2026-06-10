import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { band } from '@/data/band';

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

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: [0.1, 0.5, 0.9] },
    );

    for (const s of sections) observer.observe(s);
    return () => observer.disconnect();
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
          'fixed inset-x-0 top-0 z-40 transition-all duration-300',
          scrolled
            ? 'border-b border-brass/15 bg-ink/85 backdrop-blur'
            : 'border-b border-transparent bg-transparent',
        ].join(' ')}
      >
        <nav
          aria-label="Principal"
          className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
        >
          <a
            href="#inicio"
            className="font-display text-2xl leading-none tracking-wide text-bone transition hover:text-brass-300"
          >
            {band.name}
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={active === link.id ? 'true' : undefined}
                  className={[
                    'text-xs font-semibold uppercase tracking-[0.25em] transition',
                    active === link.id ? 'text-brass-300' : 'text-bone-200/80 hover:text-bone',
                  ].join(' ')}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#booking"
            className="hidden rounded-full bg-brass px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-ink transition hover:bg-brass-300 md:inline-flex"
          >
            Contrátanos
          </a>

          <button
            type="button"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-brass/40 text-bone transition hover:border-brass md:hidden"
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
            href="#booking"
            onClick={closeAnd('booking')}
            className="mt-8 inline-flex items-center justify-center rounded-full bg-brass px-7 py-4 text-sm font-bold uppercase tracking-[0.2em] text-ink transition hover:bg-brass-300"
          >
            Solicitar fecha
          </a>
        </div>
      )}
    </>
  );
}

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { whatsappUrl } from '@/data/band';

function WhatsAppGlyph(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.198.297-.767.967-.94 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.057 21.785h-.005a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884zm8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.47 3.488z" />
    </svg>
  );
}

export function WhatsAppFab() {
  const [visible, setVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const href = whatsappUrl(
    'Hola Legado Zupremo, los contacto por una posible fecha. ¿Tienen disponibilidad?',
  );

  useEffect(() => {
    if (!href) return;
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [href]);

  if (!href) return null;

  const motionProps = prefersReducedMotion
    ? { initial: false, animate: false, exit: undefined }
    : {
        initial: { opacity: 0, y: 16, scale: 0.85 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: 16, scale: 0.85 },
      };

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          key="wa-fab"
          {...motionProps}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contactar a Legado Zupremo por WhatsApp"
          className="group fixed bottom-6 right-6 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/40 ring-1 ring-black/10 transition hover:bg-[#1ebe57] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass-300 sm:h-16 sm:w-16"
        >
          <span className="sr-only">Contactar por WhatsApp</span>
          <WhatsAppGlyph className="h-7 w-7 sm:h-8 sm:w-8" />
          {!prefersReducedMotion && (
            <span
              aria-hidden="true"
              className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/40"
            />
          )}
        </motion.a>
      )}
    </AnimatePresence>
  );
}

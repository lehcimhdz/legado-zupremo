import { useReducedMotion } from 'framer-motion';
import { LogoMark } from '@/components/Ornament';

type Props = {
  items: string[];
  speed?: 'fast' | 'normal' | 'slow';
  reverse?: boolean;
  variant?: 'band' | 'subtle' | 'mega';
  className?: string;
};

const SPEED_CLASS: Record<NonNullable<Props['speed']>, string> = {
  fast: 'marquee-track',
  normal: 'marquee-track',
  slow: 'marquee-track-slow',
};

/**
 * Banda dorada infinita con elementos repetidos. Pausa al hover.
 * Variantes:
 * - band: barra dorada (entre secciones)
 * - subtle: oscura con texto dorado tenue
 * - mega: tipografía colosal display (para fondo de footer/hero)
 */
export function Marquee({
  items,
  speed = 'normal',
  reverse = false,
  variant = 'band',
  className = '',
}: Props) {
  const prefersReducedMotion = useReducedMotion();
  const trackClass = reverse ? 'marquee-track-rev' : SPEED_CLASS[speed];

  // Si reduce motion → render estático, sin animar, recortado.
  if (prefersReducedMotion) {
    const sample = items.slice(0, 4).join(' · ');
    if (variant === 'mega') {
      return (
        <div className={`overflow-hidden ${className}`}>
          <p className="whitespace-nowrap font-display text-[clamp(4rem,12vw,9rem)] leading-none tracking-wide text-brass-300/15">
            {sample}
          </p>
        </div>
      );
    }
    return (
      <div
        className={[
          'relative overflow-hidden',
          variant === 'band'
            ? 'border-y border-brass/30 bg-brass text-ink'
            : 'border-y border-brass/15 bg-ink-800 text-brass-300/80',
          className,
        ].join(' ')}
      >
        <p className="px-6 py-3 text-center font-display text-lg tracking-[0.3em]">{sample}</p>
      </div>
    );
  }

  if (variant === 'mega') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none overflow-hidden ${className}`}
      >
        <div className={trackClass}>
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className="flex shrink-0 items-center gap-12 pr-12 font-display text-[clamp(4rem,12vw,9rem)] leading-none tracking-wide text-brass-300/15"
            >
              {items.map((item, idx) => (
                <span key={`${dup}-${idx}`} className="whitespace-nowrap">
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }

  const isBand = variant === 'band';
  return (
    <div
      aria-hidden="true"
      className={[
        'relative overflow-x-hidden',
        isBand
          ? 'border-y border-brass-600/40 bg-brass text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.25),inset_0_-1px_0_rgba(0,0,0,0.25)]'
          : 'border-y border-brass/15 bg-ink-800/70 text-brass-300/80',
        className,
      ].join(' ')}
    >
      <div className={`${trackClass} py-4`}>
        {[0, 1].map((dup) => (
          <div
            key={dup}
            className="flex shrink-0 items-center gap-10 pr-10 text-[0.78rem] font-bold uppercase leading-tight tracking-[0.32em]"
          >
            {items.map((item, idx) => (
              <div key={`${dup}-${idx}`} className="flex shrink-0 items-center gap-10">
                <span className="whitespace-nowrap">{item}</span>
                <LogoMark
                  tone={isBand ? 'dark' : 'gold'}
                  className={`h-4 w-4 shrink-0 ${isBand ? '' : 'opacity-70'}`}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

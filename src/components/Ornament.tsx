import type { ImgHTMLAttributes, SVGProps } from 'react';

type LogoMarkProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> & {
  tone?: 'gold' | 'dark';
};

/** Sello con el logo dorado de Legado Zupremo — usado como adorno y separador. */
export function LogoMark({ tone = 'gold', className = '', style, ...props }: LogoMarkProps) {
  const filter = tone === 'dark' ? 'brightness(0) opacity(0.75)' : undefined;
  return (
    <img
      src="/images/logo-dorado.webp"
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`select-none object-contain ${className}`}
      style={filter ? { filter, ...style } : style}
      {...props}
    />
  );
}

/**
 * Concho mini ornamental — rombo geométrico con anillo de puntos.
 * Pensado para tamaños chicos (16–32px) donde el LogoMark wordmark
 * pierde legibilidad. Usa currentColor para teñirse vía className.
 */
export function MiniConcho({ className = '', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <circle cx="12" cy="12" r="10.5" stroke="currentColor" strokeWidth="0.6" opacity="0.45" />
      <circle cx="12" cy="12" r="6.5" stroke="currentColor" strokeWidth="0.4" opacity="0.35" />
      <path d="M12 4 L18 12 L12 20 L6 12 Z" fill="currentColor" />
      <circle cx="12" cy="12" r="1.6" fill="currentColor" />
      {[0, 90, 180, 270].map((deg) => (
        <circle
          key={deg}
          cx={12 + Math.cos((deg * Math.PI) / 180) * 9.5}
          cy={12 + Math.sin((deg * Math.PI) / 180) * 9.5}
          r="0.7"
          fill="currentColor"
          opacity="0.85"
        />
      ))}
    </svg>
  );
}

/** Cinta/banda dorada — separador decorativo con punta */
export function RibbonLine(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 8" fill="none" aria-hidden="true" {...props}>
      <line x1="0" y1="4" x2="50" y2="4" stroke="currentColor" strokeWidth="0.6" />
      <circle cx="55" cy="4" r="2" fill="currentColor" />
      <line x1="60" y1="4" x2="120" y2="4" stroke="currentColor" strokeWidth="0.6" />
    </svg>
  );
}

/** Esquina ornamentada — para enmarcar tarjetas tipo afiche */
export function CornerOrnament({ className = '', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M2 2 L18 2 M2 2 L2 18"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M6 6 L14 6 M6 6 L6 14"
        stroke="currentColor"
        strokeWidth="0.6"
        strokeLinecap="round"
        opacity="0.7"
      />
      <circle cx="2" cy="2" r="1.4" fill="currentColor" />
    </svg>
  );
}

/** Ondas de sonido — para hero, en fondo */
export function SoundWaves({ className = '', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 240 60"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {Array.from({ length: 28 }).map((_, i) => {
        const h = 8 + Math.abs(Math.sin(i * 0.7)) * 38 + (i % 3) * 4;
        return (
          <rect
            key={i}
            x={i * 9}
            y={30 - h / 2}
            width="3"
            height={h}
            fill="currentColor"
            opacity={0.35 + (i % 4) * 0.12}
            rx="1"
          />
        );
      })}
    </svg>
  );
}

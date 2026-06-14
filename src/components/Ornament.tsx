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

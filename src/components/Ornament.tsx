import type { SVGProps } from 'react';

/** Estrella concho — adorno mexicano dorado para esquinas y separadores */
export function StarConcho(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" {...props}>
      <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
      <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="0.6" opacity="0.4" />
      <g fill="currentColor">
        <path d="M24 4 L26 18 L40 20 L28 26 L32 40 L24 32 L16 40 L20 26 L8 20 L22 18 Z" />
        <circle cx="24" cy="24" r="2.4" />
      </g>
      {/* puntos decorativos */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <circle
          key={deg}
          cx={24 + Math.cos((deg * Math.PI) / 180) * 20}
          cy={24 + Math.sin((deg * Math.PI) / 180) * 20}
          r="0.9"
          fill="currentColor"
          opacity="0.7"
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

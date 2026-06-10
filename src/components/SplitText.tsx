import { motion, useReducedMotion, type Variants } from 'framer-motion';

type Props = {
  text: string;
  className?: string;
  delay?: number;
  /** Stagger entre letras en segundos */
  stagger?: number;
  /** Si true, anima al entrar al viewport (whileInView). Por defecto al montar. */
  whenInView?: boolean;
};

const container: Variants = {
  hidden: {},
  show: (custom: { stagger: number; delay: number }) => ({
    transition: {
      staggerChildren: custom.stagger,
      delayChildren: custom.delay,
    },
  }),
};

const child: Variants = {
  hidden: { opacity: 0, y: '0.7em', rotate: -3, filter: 'blur(6px)' },
  show: {
    opacity: 1,
    y: 0,
    rotate: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] },
  },
};

/**
 * Lettering animado por carácter — split letter reveal.
 * Cada letra entra desde abajo con un poco de blur y rotación, en stagger.
 * Espacios se preservan con `&nbsp;`. Reduce motion → texto plano.
 */
export function SplitText({
  text,
  className = '',
  delay = 0,
  stagger = 0.04,
  whenInView = false,
}: Props) {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) {
    return <span className={className}>{text}</span>;
  }

  const chars = Array.from(text);

  const motionProps = whenInView
    ? {
        initial: 'hidden' as const,
        whileInView: 'show' as const,
        viewport: { once: true, amount: 0.4 },
      }
    : {
        initial: 'hidden' as const,
        animate: 'show' as const,
      };

  return (
    <motion.span
      aria-label={text}
      className={`inline-flex flex-wrap justify-center ${className}`}
      variants={container}
      custom={{ stagger, delay }}
      {...motionProps}
    >
      {chars.map((ch, i) => (
        <motion.span
          key={`${ch}-${i}`}
          variants={child}
          className="inline-block will-change-transform"
          aria-hidden="true"
        >
          {ch === ' ' ? ' ' : ch}
        </motion.span>
      ))}
    </motion.span>
  );
}

import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

/**
 * Barra dorada finita arriba que avanza con el scroll del documento.
 * Respeta prefers-reduced-motion (renderiza una barra estática transparente).
 */
export function ScrollProgress() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] bg-gradient-to-r from-brass-600 via-brass-300 to-brass-600 shadow-[0_0_18px_rgba(228,196,119,0.55)]"
    />
  );
}

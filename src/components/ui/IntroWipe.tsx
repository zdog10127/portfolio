import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Full-screen diagonal wipe played once on load — the closest thing a
 * static site can do to Persona 5's signature "knife-cut" day-transition
 * animation. Two skewed panels (black, then red) slide off screen.
 * Skips instantly for prefers-reduced-motion.
 */
const IntroWipe: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [done, setDone] = useState(!!prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) setDone(true);
  }, [prefersReducedMotion]);

  if (done) return null;

  const ease: [number, number, number, number] = [0.76, 0, 0.24, 1];

  return (
    <div className="fixed inset-0 z-[999] overflow-hidden" aria-hidden="true">
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.25, delay: 0.45 }}
      >
        <span className="bg-p5-red text-white font-display text-3xl md:text-5xl tracking-[0.2em] px-6 py-2 p5-clip-tag">
          GT
        </span>
      </motion.div>
      <motion.div
        className="absolute inset-0 bg-p5-black origin-top-right"
        style={{ skewX: -14 }}
        initial={{ x: '0%' }}
        animate={{ x: '-130%' }}
        transition={{ duration: 0.65, delay: 0.55, ease }}
      />
      <motion.div
        className="absolute inset-0 bg-p5-red origin-top-right"
        style={{ skewX: -14 }}
        initial={{ x: '0%' }}
        animate={{ x: '-130%' }}
        transition={{ duration: 0.65, delay: 0.7, ease }}
        onAnimationComplete={() => setDone(true)}
      />
    </div>
  );
};

export default IntroWipe;

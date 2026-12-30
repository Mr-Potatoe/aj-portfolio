'use client';

import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

export default function Ambient() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.25 });

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[60] h-[2px] w-full origin-left bg-ink"
      style={{ scaleX: reduce ? scrollYProgress : progress }}
      aria-hidden="true"
    />
  );
}

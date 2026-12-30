'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

export default function Ambient() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });
  const [pointer, setPointer] = useState({ x: -400, y: -400 });
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)');
    const update = () => setFinePointer(media.matches);
    update();
    media.addEventListener('change', update);

    const onMove = (event: PointerEvent) => {
      setPointer({ x: event.clientX, y: event.clientY });
    };
    window.addEventListener('pointermove', onMove);
    return () => {
      media.removeEventListener('change', update);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="aurora aurora-one" />
        <div className="aurora aurora-two" />
        <div className="aurora aurora-three" />
        <div className="grid-fade" />
        <div className="grain" />
      </div>

      {finePointer && !reduce && (
        <div
          className="pointer-glow"
          style={{ transform: `translate3d(${pointer.x - 180}px, ${pointer.y - 180}px, 0)` }}
          aria-hidden="true"
        />
      )}

      <motion.div
        className="fixed left-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-teal-300 via-cyan-300 to-amber-200"
        style={{ scaleX: progress, width: '100%' }}
      />
    </>
  );
}

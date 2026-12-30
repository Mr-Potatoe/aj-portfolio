'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0.35, y: 14 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.45, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
}) {
  return (
    <Reveal className="max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-teal-300">{eyebrow}</p>
      <h2 className="font-display mt-4 text-4xl leading-tight text-white sm:text-5xl">{title}</h2>
      {copy && <p className="mt-4 text-base leading-7 text-slate-300 sm:text-lg">{copy}</p>}
    </Reveal>
  );
}

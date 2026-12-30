'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Reveal, SectionLabel, ease } from '@/components/Motion';
import { skillGroups } from '@/lib/portfolio';

export default function Skills() {
  const reduce = useReducedMotion();
  const items = skillGroups.flatMap((group) => group.items);

  return (
    <section id="skills" className="scroll-mt-24 py-10">
      <Reveal>
        <SectionLabel index="02" title="stack" />
        <div className="flex flex-wrap gap-2">
          {items.map((item, index) => (
            <motion.span
              key={item}
              className="skill-chip rounded-md border border-line px-2.5 py-1 font-mono text-[12px] text-mute"
              initial={reduce ? false : { opacity: 0, y: 8, scale: 0.96 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35, delay: index * 0.018, ease }}
            >
              {item}
            </motion.span>
          ))}
        </div>
        <div className="mt-8 space-y-5">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.category}
              initial={reduce ? false : { opacity: 0, x: -10 }}
              whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: index * 0.06, ease }}
            >
              <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-faint">{group.category}</p>
              <p className="mt-1 text-sm leading-6 text-mute">{group.summary}</p>
            </motion.div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Reveal, SectionLabel, ease } from '@/components/Motion';
import { profile } from '@/lib/portfolio';

export default function About() {
  const reduce = useReducedMotion();

  return (
    <section id="about" className="scroll-mt-24 py-10">
      <Reveal>
        <SectionLabel index="01" title="about" />
        <div className="space-y-4 text-[15px] leading-7 text-mute">
          {profile.about.map((paragraph, index) => (
            <motion.p
              key={paragraph}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: index * 0.08, ease }}
            >
              {paragraph}
            </motion.p>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

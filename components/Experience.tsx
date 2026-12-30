'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Reveal, SectionLabel, ease } from '@/components/Motion';
import { credentials, education, experience } from '@/lib/portfolio';

export default function Experience() {
  const reduce = useReducedMotion();

  return (
    <section id="experience" className="scroll-mt-24 py-10">
      <Reveal>
        <SectionLabel index="05" title="experience" />
        <ul>
          {experience.map((item, index) => (
            <motion.li
              key={item.role}
              className="row-shift grid gap-1 border-t border-line py-4 sm:grid-cols-[7.5rem_1fr_auto] sm:items-baseline sm:gap-4"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: index * 0.06, ease }}
            >
              <p className="font-mono text-[12px] text-faint">{item.period}</p>
              <div>
                <h3 className="text-[15px] font-medium text-ink">{item.role}</h3>
                <ul className="mt-2 space-y-1 text-sm leading-6 text-mute">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
              <p className="text-sm text-mute sm:max-w-[11rem] sm:text-right">{item.place}</p>
            </motion.li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="mt-10">
        <SectionLabel index="06" title="education" />
        <ul>
          {education.map((item, index) => (
            <motion.li
              key={item.title}
              className="row-shift grid gap-1 border-t border-line py-4 sm:grid-cols-[4rem_1fr] sm:gap-4"
              initial={reduce ? false : { opacity: 0, x: -8 }}
              whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.06, ease }}
            >
              <p className="font-mono text-[12px] text-faint">{item.period}</p>
              <div>
                <h3 className="text-[15px] font-medium text-ink">{item.title}</h3>
                <p className="mt-1 text-sm text-mute">{item.place}</p>
              </div>
            </motion.li>
          ))}
        </ul>
        {credentials.map((item) => (
          <motion.div
            key={item.title}
            className="mt-4 rounded-2xl border border-line p-4"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            whileHover={reduce ? undefined : { y: -3 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, ease }}
          >
            <h3 className="text-[15px] font-medium text-ink">{item.title}</h3>
            <p className="mt-1 font-mono text-[12px] text-mute">{item.detail}</p>
          </motion.div>
        ))}
      </Reveal>
    </section>
  );
}

'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { highlights, links, profile, skillGroups } from '@/lib/portfolio';
import { ease } from '@/components/Motion';

const marquee = skillGroups.flatMap((group) => group.items);
const socials = [
  [links.github, 'github ↗'],
  [links.stackoverflow, 'stack overflow ↗'],
  [links.facebook, 'facebook ↗'],
  [links.instagram, 'instagram ↗'],
] as const;

export default function Hero() {
  const reduce = useReducedMotion();
  const item = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14, filter: 'blur(8px)' },
          animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
          transition: { duration: 0.7, delay, ease },
        };

  return (
    <section id="top" className="scroll-mt-24 pb-10">
      <motion.div className="w-52 sm:w-60" {...item(0.04)}>
        <div className="halftone portrait-float">
          <img src={profile.avatar} alt={profile.name} className="aspect-square w-full object-cover" />
        </div>
      </motion.div>

      <h1 className="font-pixel mt-8 overflow-hidden text-[34px] leading-none text-ink" aria-label={profile.name}>
        {profile.name.split('').map((letter, index) => (
          <motion.span
            key={`${letter}-${index}`}
            className="inline-block"
            aria-hidden="true"
            initial={reduce ? false : { opacity: 0, y: '70%' }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 + index * 0.028, ease }}
          >
            {letter === ' ' ? '\u00A0' : letter}
          </motion.span>
        ))}
      </h1>

      <motion.p className="mt-4 text-[15px] leading-7 text-mute" {...item(0.28)}>
        {profile.summary}
      </motion.p>
      <motion.p className="mt-4 text-[15px] leading-7 text-mute" {...item(0.36)}>
        {profile.role}. Based in {profile.location}.{' '}
        <span className="ml-1 inline-flex items-center gap-2 align-middle text-ink">
          <span className="availability-dot shrink-0" aria-hidden="true" />
          {profile.availability}
        </span>
        .
      </motion.p>

      <motion.div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[13px] text-mute" {...item(0.44)}>
        {socials.map(([href, label]) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="link-draw hover:text-ink">
            {label}
          </a>
        ))}
      </motion.div>

      <dl className="mt-10 grid grid-cols-2 border-y border-line sm:grid-cols-4">
        {highlights.map((entry, index) => (
          <motion.div
            key={entry.label}
            className="fact-cell border-line px-3 py-4 sm:border-r sm:last:border-r-0"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + index * 0.07, duration: 0.5, ease }}
          >
            <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-faint">{entry.label}</dt>
            <dd className="mt-2 text-sm font-medium leading-5 text-ink">{entry.value}</dd>
          </motion.div>
        ))}
      </dl>

      <motion.div className="marquee-mask mt-8 overflow-hidden" {...item(0.72)} aria-hidden="true">
        <div className="marquee">
          {[...marquee, ...marquee].map((skill, index) => (
            <span key={`${skill}-${index}`} className="rounded-md border border-line px-2.5 py-1 font-mono text-[12px] text-mute">
              {skill}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

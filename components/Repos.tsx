'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Reveal, SectionLabel, ease } from '@/components/Motion';
import { links, publicRepos } from '@/lib/portfolio';

const filters = ['all', 'full-stack', 'php systems', 'web & mobile'] as const;

const groupFor = {
  all: 'All',
  'full-stack': 'Full-stack',
  'php systems': 'PHP systems',
  'web & mobile': 'Web & mobile',
} as const;

export default function Repos() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('all');
  const reduce = useReducedMotion();

  const visible = useMemo(() => {
    const group = groupFor[filter];
    return group === 'All' ? publicRepos : publicRepos.filter((repo) => repo.group === group);
  }, [filter]);

  return (
    <section id="repos" className="scroll-mt-24 py-10">
      <Reveal>
        <SectionLabel
          index="04"
          title="repos"
          action={
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="link-draw font-mono text-[12px] text-faint hover:text-ink">
              github ↗
            </a>
          }
        />
        <p className="text-sm leading-6 text-mute">
          Public repositories a reviewer can open. GitHub lists 32 public repositories on the profile.
        </p>
      </Reveal>
      <div className="mt-5 flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={`relative rounded-md border px-2.5 py-1 font-mono text-[12px] ${
              filter === item ? 'border-ink text-paper' : 'border-line text-mute hover:text-ink'
            }`}
          >
            {filter === item && (
              <motion.span
                layoutId={reduce ? undefined : 'repo-filter'}
                className="absolute inset-0 rounded-md bg-ink"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative z-10">{item}</span>
          </button>
        ))}
      </div>
      <ul className="mt-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((repo, index) => (
            <motion.li
              layout
              key={repo.name}
              className="row-shift border-t border-line py-4"
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.28, delay: reduce ? 0 : Math.min(index, 8) * 0.03, ease }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-[15px] font-medium text-ink">{repo.name}</h3>
                  <p className="mt-1 text-sm leading-6 text-mute">{repo.description}</p>
                  <div className="mt-2 flex flex-wrap gap-3 font-mono text-[12px]">
                    <a href={repo.href} target="_blank" rel="noopener noreferrer" className="link-draw text-ink">
                      repository ↗
                    </a>
                    {repo.liveUrl && (
                      <a href={repo.liveUrl} target="_blank" rel="noopener noreferrer" className="link-draw text-mute hover:text-ink">
                        live demo ↗
                      </a>
                    )}
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-faint">{repo.language}</span>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </section>
  );
}

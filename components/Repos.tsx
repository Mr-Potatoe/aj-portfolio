'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { SectionHeading } from '@/components/Motion';
import { links, publicRepos } from '@/lib/portfolio';

const filters = ['All', 'Full-stack', 'PHP systems', 'Web & mobile'] as const;

export default function Repos() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');

  const visible = useMemo(
    () => (filter === 'All' ? publicRepos : publicRepos.filter((repo) => repo.group === filter)),
    [filter],
  );

  return (
    <section id="repos" className="scroll-mt-28 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="GitHub"
            title="Public repositories"
            copy="These repositories are public, so a reviewer can open the code. GitHub lists 32 public repositories on the profile; the strongest ones for hiring review are below."
          />
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-teal-200 hover:text-white"
          >
            <Github className="h-4 w-4" />
            github.com/Mr-Potatoe
          </a>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                filter === item
                  ? 'bg-teal-300 text-slate-950'
                  : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <motion.div layout className="mt-8 grid gap-4 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((repo) => (
              <motion.article
                layout
                key={repo.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.28 }}
                className="glass glass-hover rounded-3xl p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold text-white">{repo.name}</h3>
                  <span className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-slate-300">{repo.language}</span>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-300">{repo.description}</p>
                <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
                  <a href={repo.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-teal-200 hover:underline">
                    Repository
                    <Github className="h-4 w-4" />
                  </a>
                  {repo.liveUrl && (
                    <a href={repo.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-slate-200 hover:underline">
                      Live demo
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

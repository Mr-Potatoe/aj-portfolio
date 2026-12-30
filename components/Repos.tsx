'use client';

import { useMemo, useState } from 'react';
import { SectionLabel } from '@/components/Motion';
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

  const visible = useMemo(() => {
    const group = groupFor[filter];
    return group === 'All' ? publicRepos : publicRepos.filter((repo) => repo.group === group);
  }, [filter]);

  return (
    <section id="repos" className="scroll-mt-24 py-10">
      <SectionLabel
        index="04"
        title="repos"
        action={
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="font-mono text-[12px] text-faint hover:text-ink">
            github ↗
          </a>
        }
      />
      <p className="text-sm leading-6 text-mute">
        Public repositories a reviewer can open. GitHub lists 32 public repositories on the profile.
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={`rounded-md border px-2.5 py-1 font-mono text-[12px] ${
              filter === item ? 'border-ink bg-ink text-white' : 'border-line text-mute hover:text-ink'
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <ul className="mt-4">
        {visible.map((repo) => (
          <li key={repo.name} className="border-t border-line py-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-[15px] font-medium text-ink">{repo.name}</h3>
                <p className="mt-1 text-sm leading-6 text-mute">{repo.description}</p>
                <div className="mt-2 flex flex-wrap gap-3 font-mono text-[12px]">
                  <a href={repo.href} target="_blank" rel="noopener noreferrer" className="text-ink hover:underline">
                    repository ↗
                  </a>
                  {repo.liveUrl && (
                    <a href={repo.liveUrl} target="_blank" rel="noopener noreferrer" className="text-mute hover:text-ink">
                      live demo ↗
                    </a>
                  )}
                </div>
              </div>
              <span className="shrink-0 font-mono text-[11px] text-faint">{repo.language}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

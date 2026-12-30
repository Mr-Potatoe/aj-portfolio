'use client';

import { useMemo, useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { links, publicRepos } from '@/lib/portfolio';

const filters = ['All', 'Full-stack', 'PHP systems', 'Web & mobile'] as const;

export default function Repos() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');

  const visible = useMemo(
    () => (filter === 'All' ? publicRepos : publicRepos.filter((repo) => repo.group === filter)),
    [filter],
  );

  return (
    <section id="repos" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">GitHub</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">Public repositories</h2>
            <p className="mt-4 max-w-2xl text-slate-600">
              These repositories are public, so a reviewer can open the code. GitHub lists 32 public repositories on the profile; the strongest ones for hiring review are below.
            </p>
          </div>
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-teal-800 hover:text-teal-950"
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
                filter === item ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {visible.map((repo) => (
            <article key={repo.name} className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-semibold text-slate-900">{repo.name}</h3>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">{repo.language}</span>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{repo.description}</p>
              <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
                <a href={repo.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-teal-800 hover:underline">
                  Repository
                  <Github className="h-4 w-4" />
                </a>
                {repo.liveUrl && (
                  <a href={repo.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-slate-700 hover:underline">
                    Live demo
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

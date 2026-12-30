'use client';

import { useState } from 'react';
import { Reveal, SectionLabel } from '@/components/Motion';
import { featuredProjects, moreSystems, type Project } from '@/lib/portfolio';

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="mt-4 flex flex-wrap gap-3 font-mono text-[12px]">
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-ink underline-offset-4 hover:underline">
          live demo ↗
        </a>
      )}
      {project.repoUrl && (
        <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="text-mute hover:text-ink">
          source ↗
        </a>
      )}
      {!project.repoUrl && project.sourceNote && <span className="text-faint">{project.sourceNote}</span>}
    </div>
  );
}

export default function Projects() {
  const [active, setActive] = useState(0);
  const total = featuredProjects.length;

  const card = (index: number) => featuredProjects[(index + total) % total];
  const previous = card(active - 1);
  const current = card(active);
  const next = card(active + 1);

  return (
    <section id="projects" className="scroll-mt-24 py-10">
      <Reveal>
        <SectionLabel
          index="03"
          title="projects"
          action={
            <a href="#repos" className="font-mono text-[12px] text-faint hover:text-ink">
              all repos →
            </a>
          }
        />
      </Reveal>

      <div className="relative mx-auto mt-6 hidden max-w-lg md:block">
        {[
          { project: previous, index: (active - 1 + total) % total, side: 'left' as const },
          { project: next, index: (active + 1) % total, side: 'right' as const },
        ].map((item) => (
          <button
            key={`${item.side}-${item.project.title}`}
            type="button"
            onClick={() => setActive(item.index)}
            className={`absolute top-8 w-[72%] rounded-2xl border border-line bg-white p-5 text-left shadow-sm transition ${
              item.side === 'left' ? 'left-0 -rotate-6' : 'right-0 rotate-6'
            }`}
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-faint">{item.project.category}</p>
            <h3 className="font-pixel mt-3 text-lg text-ink">{item.project.title}</h3>
            <p className="mt-2 line-clamp-2 text-sm leading-6 text-mute">{item.project.summary}</p>
          </button>
        ))}

        <article className="relative z-10 mx-auto w-[78%] rounded-2xl border border-line bg-white p-5 shadow-[0_18px_40px_rgba(0,0,0,0.08)]">
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-faint">{current.category}</p>
          <h3 className="font-pixel mt-3 text-xl text-ink">{current.title}</h3>
          <p className="mt-3 text-sm leading-6 text-neutral-700">{current.summary}</p>
          <p className="mt-3 text-sm leading-6 text-ink">{current.outcome}</p>
          <ProjectLinks project={current} />
        </article>
      </div>

      <article className="mt-4 rounded-2xl border border-line bg-white p-5 shadow-sm md:hidden">
        <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-faint">{current.category}</p>
        <h3 className="font-pixel mt-3 text-xl text-ink">{current.title}</h3>
        <p className="mt-3 text-sm leading-6 text-neutral-700">{current.summary}</p>
        <p className="mt-3 text-sm leading-6 text-ink">{current.outcome}</p>
        <ProjectLinks project={current} />
      </article>

      <div className="mt-5 flex items-center justify-center gap-4 font-mono text-[12px] text-mute">
        <button type="button" onClick={() => setActive((value) => (value - 1 + total) % total)} className="min-h-11 px-3 hover:text-ink">
          ← prev
        </button>
        <span>
          {String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <button type="button" onClick={() => setActive((value) => (value + 1) % total)} className="min-h-11 px-3 hover:text-ink">
          next →
        </button>
      </div>

      <div className="mt-12">
        <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-faint">more deployed systems</p>
        <ul className="mt-3">
          {moreSystems.map((project) => (
            <li key={project.title} className="border-t border-line py-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h4 className="text-[15px] font-medium text-ink">{project.title}</h4>
                  <p className="mt-1 text-sm leading-6 text-mute">{project.summary}</p>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-faint">{project.category}</span>
              </div>
              <ProjectLinks project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

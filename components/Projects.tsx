'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Reveal, SectionLabel, ease } from '@/components/Motion';
import { featuredProjects, moreSystems, type Project } from '@/lib/portfolio';

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="mt-4 flex flex-wrap gap-3 font-mono text-[12px]">
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="link-draw text-ink">
          live demo ↗
        </a>
      )}
      {project.repoUrl && (
        <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="link-draw text-mute hover:text-ink">
          source ↗
        </a>
      )}
      {!project.repoUrl && project.sourceNote && <span className="text-faint">{project.sourceNote}</span>}
    </div>
  );
}

function ProjectBody({ project, large }: { project: Project; large?: boolean }) {
  return (
    <>
      <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-faint">{project.category}</p>
      <h3 className={`font-pixel mt-3 text-ink ${large ? 'text-xl' : 'text-lg'}`}>{project.title}</h3>
      <p className="mt-3 text-sm leading-6 text-mute">{project.summary}</p>
      {large && <p className="mt-3 text-sm leading-6 text-ink">{project.outcome}</p>}
      {large && <ProjectLinks project={project} />}
    </>
  );
}

export default function Projects() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduce = useReducedMotion();
  const total = featuredProjects.length;

  const card = (index: number) => featuredProjects[(index + total) % total];
  const previous = card(active - 1);
  const current = card(active);
  const next = card(active + 1);

  const go = (step: number) => {
    setDirection(step);
    setActive((value) => (value + step + total) % total);
  };

  const jump = (index: number) => {
    setDirection(index > active ? 1 : -1);
    setActive(index);
  };

  return (
    <section id="projects" className="scroll-mt-24 py-10">
      <Reveal>
        <SectionLabel
          index="03"
          title="projects"
          action={
            <a href="#repos" className="link-draw font-mono text-[12px] text-faint hover:text-ink">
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
          <motion.button
            key={`${item.side}-${item.project.title}`}
            type="button"
            onClick={() => jump(item.index)}
            initial={false}
            animate={{ rotate: item.side === 'left' ? -6 : 6, y: 0, opacity: 1 }}
            whileHover={reduce ? undefined : { y: -8, rotate: item.side === 'left' ? -3 : 3 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            className={`absolute top-8 w-[72%] rounded-2xl border border-line bg-paper p-5 text-left shadow-sm ${
              item.side === 'left' ? 'left-0' : 'right-0'
            }`}
          >
            <ProjectBody project={item.project} />
          </motion.button>
        ))}

        <motion.article
          key={current.title}
          initial={reduce ? false : { opacity: 0.35, x: direction * 28, rotate: direction * 1.2 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 0.38, ease }}
          className="relative z-10 mx-auto w-[78%] rounded-2xl border border-line bg-paper p-5 shadow-[0_18px_40px_rgba(0,0,0,0.08)]"
        >
          <ProjectBody project={current} large />
        </motion.article>
      </div>

      <motion.article
        className="mt-4 touch-pan-y rounded-2xl border border-line bg-paper p-5 shadow-sm md:hidden"
        drag={reduce ? false : 'x'}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.16}
        onDragEnd={(_, info) => {
          if (info.offset.x < -48) go(1);
          if (info.offset.x > 48) go(-1);
        }}
      >
        <motion.div
          key={current.title}
          initial={reduce ? false : { opacity: 0.4, x: direction * 22 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.32, ease }}
        >
          <ProjectBody project={current} large />
        </motion.div>
      </motion.article>

      <div className="mt-5 flex items-center justify-center gap-4 font-mono text-[12px] text-mute">
        <button type="button" onClick={() => go(-1)} className="min-h-11 px-3 hover:text-ink">
          ← prev
        </button>
        <span className="tabular-nums">
          {String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <button type="button" onClick={() => go(1)} className="min-h-11 px-3 hover:text-ink">
          next →
        </button>
      </div>

      <Reveal className="mt-12">
        <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-faint">more deployed systems</p>
        <ul className="mt-3">
          {moreSystems.map((project, index) => (
            <motion.li
              key={project.title}
              className="row-shift border-t border-line py-4"
              initial={reduce ? false : { opacity: 0, y: 10 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.05, ease }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h4 className="text-[15px] font-medium text-ink">{project.title}</h4>
                  <p className="mt-1 text-sm leading-6 text-mute">{project.summary}</p>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-faint">{project.category}</span>
              </div>
              <ProjectLinks project={project} />
            </motion.li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

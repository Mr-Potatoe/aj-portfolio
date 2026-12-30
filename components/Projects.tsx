import { ExternalLink, Github } from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/Motion';
import { featuredProjects, moreSystems, type Project } from '@/lib/portfolio';

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="mt-5 flex flex-wrap gap-3">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-teal-300 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-teal-200"
        >
          Live demo
          <ExternalLink className="h-4 w-4" />
        </a>
      )}
      {project.repoUrl && (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          <Github className="h-4 w-4" />
          Source
        </a>
      )}
      {!project.repoUrl && project.sourceNote && (
        <span className="inline-flex items-center rounded-full border border-white/10 px-3 py-2 text-xs font-medium text-slate-300">
          {project.sourceNote}
        </span>
      )}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-28 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Selected work"
          title="Systems built for real workflows"
          copy="Featured projects include live demos or public source. Client repositories stay private, and the demo link is the review path for those systems."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.title} delay={(index % 2) * 0.06}>
              <article className="glass glass-hover flex h-full flex-col rounded-[1.75rem] p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-300">{project.category}</p>
                  <span className="font-display text-sm text-slate-400">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="font-display mt-4 text-2xl text-white">{project.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{project.summary}</p>
                <p className="mt-3 text-sm font-medium text-teal-100">{project.outcome}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-auto">
                  <ProjectLinks project={project} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-20">
          <Reveal>
            <h3 className="font-display text-3xl text-white">More deployed systems</h3>
            <p className="mt-3 max-w-2xl text-slate-300">
              Additional live applications across billing, payroll, education, retail, and operations.
            </p>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {moreSystems.map((project, index) => (
              <Reveal key={project.title} delay={(index % 3) * 0.05}>
                <article className="glass glass-hover h-full rounded-3xl p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-300">{project.category}</p>
                  <h4 className="mt-2 text-lg font-semibold text-white">{project.title}</h4>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{project.summary}</p>
                  <ProjectLinks project={project} />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

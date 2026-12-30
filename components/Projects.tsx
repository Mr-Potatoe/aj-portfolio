import { ExternalLink, Github } from 'lucide-react';
import { featuredProjects, moreSystems, type Project } from '@/lib/portfolio';

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="mt-5 flex flex-wrap gap-3">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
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
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <Github className="h-4 w-4" />
          Source
        </a>
      )}
      {!project.repoUrl && project.sourceNote && (
        <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-2 text-xs font-medium text-slate-600">
          {project.sourceNote}
        </span>
      )}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">Selected work</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">Systems built for real workflows</h2>
        <p className="mt-4 max-w-2xl text-slate-600">
          Featured projects include live demos or public source. Client repositories stay private, and the demo link is the review path for those systems.
        </p>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {featuredProjects.map((project) => (
            <article key={project.title} className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-700">{project.category}</p>
              </div>
              <h3 className="mt-3 text-xl font-semibold text-slate-900">{project.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{project.summary}</p>
              <p className="mt-3 text-sm font-medium text-slate-800">{project.outcome}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-600 ring-1 ring-slate-200">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-auto">
                <ProjectLinks project={project} />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16">
          <h3 className="text-2xl font-semibold text-slate-900">More deployed systems</h3>
          <p className="mt-3 max-w-2xl text-slate-600">
            Additional live applications across billing, payroll, education, retail, and operations.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {moreSystems.map((project) => (
              <article key={project.title} className="rounded-2xl border border-slate-200 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-700">{project.category}</p>
                <h4 className="mt-2 text-lg font-semibold text-slate-900">{project.title}</h4>
                <p className="mt-2 text-sm leading-6 text-slate-600">{project.summary}</p>
                <ProjectLinks project={project} />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

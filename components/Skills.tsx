import { skillGroups } from '@/lib/portfolio';

export default function Skills() {
  return (
    <section id="skills" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">Skills</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">What I use to ship software</h2>
        <p className="mt-4 max-w-2xl text-slate-600">
          These skills come from the systems and repositories linked below, including Next.js business apps, PHP management systems, maps, and reporting tools.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {skillGroups.map((group) => (
            <article key={group.category} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">{group.category}</h3>
              <p className="mt-2 text-sm text-slate-500">{group.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="rounded-full bg-teal-50 px-3 py-1 text-sm font-medium text-teal-800">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

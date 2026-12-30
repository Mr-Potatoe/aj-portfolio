import { Reveal, SectionHeading } from '@/components/Motion';
import { skillGroups } from '@/lib/portfolio';

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-28 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Skills"
          title="What I use to ship software"
          copy="These skills come from the systems and repositories linked below, including Next.js business apps, PHP management systems, maps, and reporting tools."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {skillGroups.map((group, index) => (
            <Reveal key={group.category} delay={index * 0.06}>
              <article className="glass glass-hover h-full rounded-3xl p-6">
                <h3 className="font-display text-2xl text-white">{group.category}</h3>
                <p className="mt-2 text-sm text-slate-400">{group.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-teal-300/20 bg-teal-300/10 px-3 py-1 text-sm font-medium text-teal-100"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

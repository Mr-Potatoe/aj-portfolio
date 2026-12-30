import { Reveal, SectionHeading } from '@/components/Motion';
import { credentials, education, experience } from '@/lib/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-28 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <SectionHeading eyebrow="Experience" title="Work that supports the portfolio" />
          <div className="relative mt-10 space-y-5 before:absolute before:bottom-4 before:left-[11px] before:top-4 before:w-px before:bg-gradient-to-b before:from-teal-300 before:to-transparent">
            {experience.map((item, index) => (
              <Reveal key={item.role} delay={index * 0.06}>
                <article className="relative pl-10">
                  <span className="absolute left-0 top-6 h-6 w-6 rounded-full border border-teal-300/40 bg-[#05070d] shadow-[0_0_18px_rgba(45,212,191,0.45)]" />
                  <div className="glass rounded-3xl p-6">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="text-lg font-semibold text-white">{item.role}</h3>
                      <p className="text-sm text-slate-400">{item.period}</p>
                    </div>
                    <p className="mt-1 text-sm font-medium text-teal-200">{item.place}</p>
                    <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-300">
                      {item.points.map((point) => (
                        <li key={point} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-300" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <Reveal>
            <h3 className="font-display text-2xl text-white">Education</h3>
            <div className="mt-4 space-y-4">
              {education.map((item) => (
                <article key={item.title} className="glass rounded-3xl p-5">
                  <p className="text-sm text-slate-400">{item.period}</p>
                  <h4 className="mt-1 font-semibold text-white">{item.title}</h4>
                  <p className="mt-1 text-sm text-slate-300">{item.place}</p>
                </article>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h3 className="font-display text-2xl text-white">Credentials</h3>
            {credentials.map((item) => (
              <article key={item.title} className="mt-4 rounded-3xl border border-teal-300/20 bg-teal-300/10 p-5">
                <h4 className="font-semibold text-white">{item.title}</h4>
                <p className="mt-1 text-sm text-teal-50">{item.detail}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import { credentials, education, experience } from '@/lib/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="bg-white py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">Experience</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">Work that supports the portfolio</h2>
          <div className="mt-8 space-y-6">
            {experience.map((item) => (
              <article key={item.role} className="rounded-2xl border border-slate-200 p-6">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-lg font-semibold text-slate-900">{item.role}</h3>
                  <p className="text-sm text-slate-500">{item.period}</p>
                </div>
                <p className="mt-1 text-sm font-medium text-teal-800">{item.place}</p>
                <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-600">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <div>
            <h3 className="text-xl font-semibold text-slate-900">Education</h3>
            <div className="mt-4 space-y-4">
              {education.map((item) => (
                <article key={item.title} className="rounded-2xl bg-slate-50 p-5">
                  <p className="text-sm text-slate-500">{item.period}</p>
                  <h4 className="mt-1 font-semibold text-slate-900">{item.title}</h4>
                  <p className="mt-1 text-sm text-slate-600">{item.place}</p>
                </article>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-slate-900">Credentials</h3>
            {credentials.map((item) => (
              <article key={item.title} className="mt-4 rounded-2xl border border-teal-100 bg-teal-50 p-5">
                <h4 className="font-semibold text-slate-900">{item.title}</h4>
                <p className="mt-1 text-sm text-slate-600">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

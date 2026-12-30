import { Reveal, SectionLabel } from '@/components/Motion';
import { credentials, education, experience } from '@/lib/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-10">
      <Reveal>
        <SectionLabel index="05" title="experience" />
        <ul>
          {experience.map((item) => (
            <li key={item.role} className="grid gap-1 border-t border-line py-4 sm:grid-cols-[7.5rem_1fr_auto] sm:items-baseline sm:gap-4">
              <p className="font-mono text-[12px] text-faint">{item.period}</p>
              <div>
                <h3 className="text-[15px] font-medium text-ink">{item.role}</h3>
                <ul className="mt-2 space-y-1 text-sm leading-6 text-mute">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
              <p className="text-sm text-mute sm:max-w-[11rem] sm:text-right">{item.place}</p>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="mt-10">
        <SectionLabel index="06" title="education" />
        <ul>
          {education.map((item) => (
            <li key={item.title} className="grid gap-1 border-t border-line py-4 sm:grid-cols-[4rem_1fr] sm:gap-4">
              <p className="font-mono text-[12px] text-faint">{item.period}</p>
              <div>
                <h3 className="text-[15px] font-medium text-ink">{item.title}</h3>
                <p className="mt-1 text-sm text-mute">{item.place}</p>
              </div>
            </li>
          ))}
        </ul>
        {credentials.map((item) => (
          <div key={item.title} className="mt-4 rounded-2xl border border-line p-4">
            <h3 className="text-[15px] font-medium text-ink">{item.title}</h3>
            <p className="mt-1 font-mono text-[12px] text-mute">{item.detail}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

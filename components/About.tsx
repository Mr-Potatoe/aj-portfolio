import { Reveal, SectionHeading } from '@/components/Motion';
import { profile } from '@/lib/portfolio';

export default function About() {
  return (
    <section id="about" className="scroll-mt-28 py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr]">
        <SectionHeading eyebrow="About" title="Built for teams that need working systems" />
        <div className="space-y-4">
          {profile.about.map((paragraph, index) => (
            <Reveal key={paragraph} delay={index * 0.08}>
              <p className="glass rounded-3xl p-6 text-base leading-7 text-slate-300">{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

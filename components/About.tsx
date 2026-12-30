import { Reveal, SectionLabel } from '@/components/Motion';
import { profile } from '@/lib/portfolio';

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-10">
      <Reveal>
        <SectionLabel index="01" title="about" />
        <div className="space-y-4 text-[15px] leading-7 text-neutral-700">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

import { Reveal, SectionLabel } from '@/components/Motion';
import { skillGroups } from '@/lib/portfolio';

export default function Skills() {
  const items = skillGroups.flatMap((group) => group.items);

  return (
    <section id="skills" className="scroll-mt-24 py-10">
      <Reveal>
        <SectionLabel index="02" title="stack" />
        <div className="flex flex-wrap gap-2">
          {items.map((item) => (
            <span key={item} className="rounded-md border border-line px-2.5 py-1 font-mono text-[12px] text-neutral-700">
              {item}
            </span>
          ))}
        </div>
        <div className="mt-8 space-y-5">
          {skillGroups.map((group) => (
            <div key={group.category}>
              <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-faint">{group.category}</p>
              <p className="mt-1 text-sm leading-6 text-mute">{group.summary}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

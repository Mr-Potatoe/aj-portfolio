import { highlights, links, profile } from '@/lib/portfolio';

export default function Hero() {
  return (
    <section id="top" className="scroll-mt-24 pb-16">
      <div className="halftone w-52 sm:w-60">
        <img src={profile.avatar} alt={profile.name} className="aspect-square w-full object-cover" />
      </div>

      <h1 className="font-pixel mt-8 text-[34px] leading-none text-ink">{profile.name}</h1>
      <p className="mt-4 text-[15px] leading-7 text-neutral-700">{profile.summary}</p>
      <p className="mt-4 text-[15px] leading-7 text-neutral-700">
        {profile.role}. Based in {profile.location}. {profile.availability}.
      </p>

      <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[13px] text-mute">
        <a href={links.github} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
          github ↗
        </a>
        <a href={links.stackoverflow} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
          stack overflow ↗
        </a>
        <a href={links.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
          facebook ↗
        </a>
        <a href={links.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
          instagram ↗
        </a>
      </div>

      <dl className="mt-10 grid grid-cols-2 border-y border-line sm:grid-cols-4">
        {highlights.map((item) => (
          <div key={item.label} className="border-line px-3 py-4 sm:border-r sm:last:border-r-0">
            <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-faint">{item.label}</dt>
            <dd className="mt-2 text-sm font-medium leading-5 text-ink">{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

import { profile } from '@/lib/portfolio';

export default function About() {
  return (
    <section id="about" className="bg-white py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">About</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">Built for teams that need working systems</h2>
        </div>
        <div className="space-y-4 text-base leading-7 text-slate-600">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

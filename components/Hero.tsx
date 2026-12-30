import { ArrowRight, Github, Mail, MapPin } from 'lucide-react';
import { highlights, links, profile } from '@/lib/portfolio';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(45,212,191,0.18),transparent_34%),radial-gradient(circle_at_left,rgba(14,165,233,0.16),transparent_30%)]" />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-3 py-1 text-sm font-medium text-teal-200">
            <span className="h-2 w-2 rounded-full bg-teal-300" />
            {profile.availability}
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-4 text-xl text-slate-200">{profile.role}</p>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">{profile.summary}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-teal-300"
            >
              View selected work
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <Github className="h-4 w-4" />
              Open GitHub
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-300">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-teal-300" />
              {profile.location}
            </span>
            <a href={links.email} className="inline-flex items-center gap-2 hover:text-white">
              <Mail className="h-4 w-4 text-teal-300" />
              {profile.email}
            </a>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl">
          <img
            src={profile.avatar}
            alt={profile.name}
            className="h-28 w-28 rounded-2xl border border-white/10 object-cover"
          />
          <dl className="mt-6 space-y-4">
            {highlights.map((item) => (
              <div key={item.label} className="border-t border-white/10 pt-4 first:border-t-0 first:pt-0">
                <dt className="text-xs uppercase tracking-[0.16em] text-slate-400">{item.label}</dt>
                <dd className="mt-1 text-base font-medium text-white">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

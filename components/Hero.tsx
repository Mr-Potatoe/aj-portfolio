'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Github, Mail, MapPin } from 'lucide-react';
import { highlights, links, profile, skillGroups } from '@/lib/portfolio';

const marqueeItems = skillGroups.flatMap((group) => group.items);

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section id="top" className="relative overflow-x-clip pb-10 pt-8 sm:pt-14">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-teal-300/30 bg-teal-300/10 px-3 py-1 text-sm font-medium text-teal-100"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-teal-300" />
            {profile.availability}
          </motion.p>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.7 }}
            className="font-display mt-6 text-5xl leading-[0.95] tracking-tight text-white sm:text-7xl"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="mt-5 text-xl text-teal-100 sm:text-2xl"
          >
            {profile.role}
          </motion.p>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24 }}
            className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#projects"
              onClick={(event) => {
                event.preventDefault();
                const target = document.getElementById('projects');
                if (!target) return;
                const header = document.querySelector('header');
                const offset = (header instanceof HTMLElement ? header.offsetHeight : 80) + 20;
                const top = window.scrollY + target.getBoundingClientRect().top - offset;
                window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
                window.history.replaceState(null, '', '#projects');
              }}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-teal-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-teal-200"
            >
              View selected work
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <Github className="h-4 w-4" />
              Open GitHub
            </a>
          </motion.div>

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

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.18, duration: 0.8 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="orbit absolute inset-6 rounded-full border border-dashed border-teal-300/30" />
          <div className="glass relative rounded-[2rem] p-6">
            <div className="flex items-center gap-4">
              <img
                src={profile.avatar}
                alt={profile.name}
                className="h-24 w-24 rounded-3xl border border-white/10 object-cover shadow-[0_0_40px_rgba(45,212,191,0.25)]"
              />
              <div>
                <p className="text-sm text-slate-400">Open to junior roles</p>
                <p className="font-display mt-1 text-2xl text-white">Ship the system. Show the demo.</p>
              </div>
            </div>
            <dl className="mt-6 grid gap-3">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={reduce ? false : { opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.28 + index * 0.08 }}
                  className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3"
                >
                  <dt className="text-[11px] uppercase tracking-[0.18em] text-slate-400">{item.label}</dt>
                  <dd className="mt-1 text-sm font-medium text-white">{item.value}</dd>
                </motion.div>
              ))}
            </dl>
          </div>
        </motion.div>
      </div>

      <div className="mt-14 overflow-hidden border-y border-white/10 py-4">
        <div className="marquee">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

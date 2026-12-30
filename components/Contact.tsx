'use client';

import { FormEvent, useState } from 'react';
import { Github, Mail, MapPin, Send } from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/Motion';
import { links, profile } from '@/lib/portfolio';

export default function Contact() {
  const [status, setStatus] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') || '').trim();
    const email = String(form.get('email') || '').trim();
    const message = String(form.get('message') || '').trim();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus('Your email app should open with this message.');
  };

  return (
    <section id="contact" className="scroll-mt-28 py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Let’s talk about a role or a project"
            copy="I am available for junior web developer roles and freelance builds. Email is the fastest way to reach me."
          />
          <div className="mt-8 space-y-4 text-sm text-slate-200">
            <a href={links.email} className="flex items-center gap-3 hover:text-white">
              <Mail className="h-4 w-4 text-teal-300" />
              {profile.email}
            </a>
            <p className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-teal-300" />
              {profile.location}
            </p>
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white">
              <Github className="h-4 w-4 text-teal-300" />
              github.com/{profile.githubHandle}
            </a>
          </div>
        </div>

        <Reveal>
          <form onSubmit={handleSubmit} className="glass rounded-[2rem] p-6">
            <label className="block text-sm font-medium text-slate-200">
              Name
              <input name="name" required className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white outline-none focus:border-teal-300" />
            </label>
            <label className="mt-4 block text-sm font-medium text-slate-200">
              Email
              <input name="email" type="email" required className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white outline-none focus:border-teal-300" />
            </label>
            <label className="mt-4 block text-sm font-medium text-slate-200">
              Message
              <textarea name="message" required rows={5} className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white outline-none focus:border-teal-300" />
            </label>
            <button type="submit" className="mt-5 inline-flex items-center gap-2 rounded-full bg-teal-300 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-teal-200">
              <Send className="h-4 w-4" />
              Compose email
            </button>
            {status && (
              <p className="mt-3 text-sm text-slate-300">
                {status} If it does not open, email{' '}
                <a className="font-medium text-teal-200 underline" href={links.email}>
                  {profile.email}
                </a>
                .
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

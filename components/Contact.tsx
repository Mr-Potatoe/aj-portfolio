'use client';

import { FormEvent, useState } from 'react';
import { Reveal, SectionLabel } from '@/components/Motion';
import { links, profile } from '@/lib/portfolio';

export default function Contact() {
  const [status, setStatus] = useState('');
  const [copied, setCopied] = useState(false);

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

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 py-10">
      <Reveal>
        <SectionLabel index="07" title="contact" />
        <p className="text-[15px] leading-7 text-neutral-700">
          Available for junior web developer roles and freelance builds. Email is the fastest way to reach me.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a href={links.email} className="font-mono text-sm text-ink">
            {profile.email}
          </a>
          <button type="button" onClick={copyEmail} className="font-mono text-[12px] text-mute hover:text-ink">
            {copied ? 'copied' : 'copy'}
          </button>
        </div>
        <p className="mt-2 text-sm text-mute">{profile.location}</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-3">
          <input name="name" required placeholder="Name" className="w-full border-b border-line bg-transparent py-2 text-sm outline-none placeholder:text-faint" />
          <input name="email" type="email" required placeholder="Email" className="w-full border-b border-line bg-transparent py-2 text-sm outline-none placeholder:text-faint" />
          <textarea name="message" required rows={4} placeholder="Message" className="w-full border-b border-line bg-transparent py-2 text-sm outline-none placeholder:text-faint" />
          <button type="submit" className="mt-2 rounded-full bg-ink px-4 py-2 font-mono text-[12px] text-white">
            compose email
          </button>
          {status && (
            <p className="text-sm text-mute">
              {status} If it does not open, email{' '}
              <a className="text-ink underline" href={links.email}>
                {profile.email}
              </a>
              .
            </p>
          )}
        </form>
      </Reveal>
    </section>
  );
}

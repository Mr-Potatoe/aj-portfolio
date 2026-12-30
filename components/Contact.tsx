'use client';

import { FormEvent, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Reveal, SectionLabel, ease } from '@/components/Motion';
import { links, profile } from '@/lib/portfolio';

export default function Contact() {
  const [status, setStatus] = useState('');
  const [copied, setCopied] = useState(false);
  const reduce = useReducedMotion();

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
        <p className="text-[15px] leading-7 text-mute">
          Available for junior web developer roles and freelance builds. Email is the fastest way to reach me.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a href={links.email} className="link-draw font-mono text-sm text-ink">
            {profile.email}
          </a>
          <motion.button
            type="button"
            onClick={copyEmail}
            whileTap={reduce ? undefined : { scale: 0.94 }}
            className="font-mono text-[12px] text-mute hover:text-ink"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={copied ? 'copied' : 'copy'}
                initial={reduce ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="inline-block"
              >
                {copied ? 'copied' : 'copy'}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
        <p className="mt-2 text-sm text-mute">{profile.location}</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-3">
          <input name="name" required placeholder="Name" className="field-line w-full border-b border-line bg-transparent py-2 text-sm outline-none placeholder:text-faint" />
          <input name="email" type="email" required placeholder="Email" className="field-line w-full border-b border-line bg-transparent py-2 text-sm outline-none placeholder:text-faint" />
          <textarea name="message" required rows={4} placeholder="Message" className="field-line w-full border-b border-line bg-transparent py-2 text-sm outline-none placeholder:text-faint" />
          <motion.button
            type="submit"
            whileHover={reduce ? undefined : { y: -1 }}
            whileTap={reduce ? undefined : { scale: 0.97 }}
            className="mt-2 rounded-full bg-ink px-4 py-2 font-mono text-[12px] text-paper"
          >
            compose email
          </motion.button>
          <AnimatePresence>
            {status && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease }}
                className="text-sm text-mute"
              >
                {status} If it does not open, email{' '}
                <a className="text-ink underline" href={links.email}>
                  {profile.email}
                </a>
                .
              </motion.p>
            )}
          </AnimatePresence>
        </form>
      </Reveal>
    </section>
  );
}

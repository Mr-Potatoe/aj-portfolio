'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import ThemeSwitch from '@/components/ThemeSwitch';
import { links, profile } from '@/lib/portfolio';

const nav = [
  { href: '#about', label: 'about' },
  { href: '#skills', label: 'stack' },
  { href: '#projects', label: 'projects' },
  { href: '#repos', label: 'repos' },
  { href: '#experience', label: 'experience' },
  { href: '#contact', label: 'contact' },
];

function scrollToId(href: string) {
  const target = document.getElementById(href.slice(1));
  if (!target) return;
  const mobile = window.matchMedia('(max-width: 1023px)').matches;
  const offset = mobile ? 76 : 24;
  const top = window.scrollY + target.getBoundingClientRect().top - offset;
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  window.history.replaceState(null, '', href);
}

export default function Header() {
  const [open, setOpen] = useState(false);

  const goTo = (href: string) => {
    setOpen(false);
    window.setTimeout(() => scrollToId(href), 40);
  };

  return (
    <>
      <aside className="fixed bottom-0 left-0 top-0 z-40 hidden w-64 flex-col justify-between px-8 py-10 lg:flex">
        <div>
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              goTo('#top');
            }}
            className="font-pixel text-lg text-ink"
          >
            {profile.shortName}
          </a>
          <nav className="mt-10 space-y-2">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) => {
                  event.preventDefault();
                  goTo(item.href);
                }}
                className="block font-mono text-[13px] text-mute transition hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="space-y-3">
          <ThemeSwitch />
          <p className="font-mono text-[11px] leading-5 text-faint">For work, write to</p>
          <a href={links.email} className="inline-flex items-center gap-2 font-mono text-[12px] text-ink">
            {profile.email}
          </a>
        </div>
      </aside>

      <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-md lg:hidden">
        <div className="flex items-center justify-between px-5 py-4">
          <a href="#top" className="font-pixel text-lg text-ink">
            {profile.shortName}
          </a>
          <div className="flex items-center gap-2">
            <ThemeSwitch />
          <button
            type="button"
            className="p-1 text-ink"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 bg-paper px-5 pb-8 pt-20 lg:hidden"
          >
            <nav className="space-y-4">
              {nav.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04 }}
                  onClick={(event) => {
                    event.preventDefault();
                    goTo(item.href);
                  }}
                  className="block font-mono text-2xl text-mute"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>
            <a href={links.email} className="mt-10 block font-mono text-sm text-ink">
              {profile.email}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import ThemeSwitch from '@/components/ThemeSwitch';
import { ease } from '@/components/Motion';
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
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const offset = mobile ? 76 : 24;
  const top = window.scrollY + target.getBoundingClientRect().top - offset;
  window.scrollTo({ top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth' });
  window.history.replaceState(null, '', href);
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('top');
  const reduce = useReducedMotion();

  useEffect(() => {
    const ids = ['top', ...nav.map((item) => item.href.slice(1))];
    const onScroll = () => {
      let current = 'top';
      const marker = Math.min(180, window.innerHeight * 0.34);
      for (const id of ids) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= marker) current = id;
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 12;
      if (atBottom) current = ids[ids.length - 1];
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goTo = (href: string) => {
    setOpen(false);
    window.setTimeout(() => scrollToId(href), 40);
  };

  return (
    <>
      <motion.aside
        className="fixed bottom-0 left-0 top-0 z-40 hidden w-64 flex-col justify-between px-8 py-10 lg:flex"
        initial={reduce ? false : { opacity: 0, x: -18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease }}
      >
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
          <nav className="mt-10 space-y-1">
            {nav.map((item, index) => {
              const current = active === item.href.slice(1);
              return (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={reduce ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + index * 0.05, duration: 0.4, ease }}
                  onClick={(event) => {
                    event.preventDefault();
                    goTo(item.href);
                  }}
                  className={`relative block py-1 pl-3 font-mono text-[13px] ${current ? 'text-ink' : 'text-mute hover:text-ink'}`}
                >
                  {current && (
                    <motion.span
                      layoutId="nav-marker"
                      className="absolute bottom-1 left-0 top-1 w-px bg-ink"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item.label}
                </motion.a>
              );
            })}
          </nav>
        </div>
        <motion.div
          className="space-y-3"
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.45, ease }}
        >
          <ThemeSwitch scope="sidebar" />
          <p className="font-mono text-[11px] leading-5 text-faint">For work, write to</p>
          <a href={links.email} className="link-draw inline-flex items-center gap-2 font-mono text-[12px] text-ink">
            {profile.email}
          </a>
        </motion.div>
      </motion.aside>

      <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-md lg:hidden">
        <div className="flex items-center justify-between px-5 py-4">
          <a
            href="#top"
            className="font-pixel text-lg text-ink"
            onClick={(event) => {
              event.preventDefault();
              goTo('#top');
            }}
          >
            {profile.shortName}
          </a>
          <div className="flex items-center gap-2">
            <ThemeSwitch scope="mobile" />
            <button
              type="button"
              className="p-1 text-ink"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? 'close' : 'open'}
                  className="block"
                  initial={reduce ? false : { opacity: 0, rotate: -40, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0, rotate: 40, scale: 0.8 }}
                  transition={{ duration: 0.18 }}
                >
                  {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 bg-paper px-5 pb-8 pt-20 lg:hidden"
          >
            <nav className="space-y-4">
              {nav.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.35, ease }}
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

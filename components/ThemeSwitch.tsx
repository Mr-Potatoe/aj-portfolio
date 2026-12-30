'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'aj-theme';

export function readTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  return window.localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light';
}

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  window.localStorage.setItem(STORAGE_KEY, theme);
}

export default function ThemeSwitch({ scope = 'theme' }: { scope?: string }) {
  const [theme, setTheme] = useState<Theme>('light');
  const reduce = useReducedMotion();

  useEffect(() => {
    setTheme(readTheme());
  }, []);

  const choose = (next: Theme) => {
    applyTheme(next);
    setTheme(next);
  };

  return (
    <div className="inline-flex rounded-full border border-line p-0.5" role="group" aria-label="Theme">
      {(['light', 'dark'] as const).map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => choose(item)}
          aria-pressed={theme === item}
          className={`relative rounded-full px-2.5 py-1 font-mono text-[11px] ${
            theme === item ? 'text-paper' : 'text-mute hover:text-ink'
          }`}
        >
          {theme === item && (
            <motion.span
              layoutId={reduce ? undefined : `${scope}-pill`}
              className="absolute inset-0 rounded-full bg-ink"
              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            />
          )}
          <span className="relative z-10">{item}</span>
        </button>
      ))}
    </div>
  );
}

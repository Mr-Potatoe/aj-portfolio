'use client';

import { useEffect, useState } from 'react';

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

export default function ThemeSwitch() {
  const [theme, setTheme] = useState<Theme>('light');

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
          className={`rounded-full px-2.5 py-1 font-mono text-[11px] ${
            theme === item ? 'bg-ink text-paper' : 'text-mute hover:text-ink'
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

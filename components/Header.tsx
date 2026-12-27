'use client';

import { useState } from 'react';
import { Menu, X, Github } from 'lucide-react';
import Link from 'next/link';

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg text-slate-900">
          <img
            src="https://avatars.githubusercontent.com/u/132731058?v=4"
            alt="AJ Arns Jayme"
            className="h-10 w-10 rounded-lg border-2 border-indigo-600"
          />
          <span className="hidden sm:inline">AJ Arns</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#skills" className="text-sm font-medium hover:text-indigo-600 transition">Skills</a>
          <a href="#experience" className="text-sm font-medium hover:text-indigo-600 transition">Experience</a>
          <a href="#projects" className="text-sm font-medium hover:text-indigo-600 transition">Projects</a>
          <a href="#contact" className="text-sm font-medium hover:text-indigo-600 transition">Contact</a>
          <a
            href="https://github.com/Mr-Potatoe"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium hover:text-indigo-600"
          >
            <Github className="h-4 w-4" /> GitHub
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 rounded-md hover:bg-slate-100"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
          <a href="#skills" onClick={() => setOpen(false)} className="block text-sm font-medium">Skills</a>
          <a href="#experience" onClick={() => setOpen(false)} className="block text-sm font-medium">Experience</a>
          <a href="#projects" onClick={() => setOpen(false)} className="block text-sm font-medium">Projects</a>
          <a href="#contact" onClick={() => setOpen(false)} className="block text-sm font-medium">Contact</a>
          <a href="https://github.com/Mr-Potatoe" target="_blank" className="block text-sm font-medium">GitHub</a>
        </div>
      )}
    </header>
  );
}

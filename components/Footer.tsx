import { links, profile } from '@/lib/portfolio';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <div className="flex flex-wrap gap-4">
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="hover:text-teal-200">GitHub</a>
          <a href={links.stackoverflow} target="_blank" rel="noopener noreferrer" className="hover:text-teal-200">Stack Overflow</a>
          <a href={links.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-teal-200">Facebook</a>
          <a href={links.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-teal-200">Instagram</a>
          <a href={links.email} className="hover:text-teal-200">Email</a>
        </div>
      </div>
    </footer>
  );
}

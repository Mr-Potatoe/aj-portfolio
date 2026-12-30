import { links, profile } from '@/lib/portfolio';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <div className="flex flex-wrap gap-4">
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="hover:text-teal-800">GitHub</a>
          <a href={links.stackoverflow} target="_blank" rel="noopener noreferrer" className="hover:text-teal-800">Stack Overflow</a>
          <a href={links.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-teal-800">Facebook</a>
          <a href={links.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-teal-800">Instagram</a>
          <a href={links.email} className="hover:text-teal-800">Email</a>
        </div>
      </div>
    </footer>
  );
}

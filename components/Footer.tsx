import { Reveal } from '@/components/Motion';
import { links, profile } from '@/lib/portfolio';

export default function Footer() {
  return (
    <Reveal>
      <footer className="mt-8 border-t border-line py-8">
        <div className="flex flex-col gap-3 font-mono text-[12px] text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <div className="flex flex-wrap gap-3">
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="link-draw hover:text-ink">github</a>
            <a href={links.stackoverflow} target="_blank" rel="noopener noreferrer" className="link-draw hover:text-ink">stack overflow</a>
            <a href={links.email} className="link-draw hover:text-ink">email</a>
          </div>
        </div>
      </footer>
    </Reveal>
  );
}

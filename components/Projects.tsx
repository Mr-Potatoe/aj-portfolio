export default function Projects() {
  const projects = [
    {
      title: 'Responsive Web Applications',
      desc: 'Built multiple client projects focused on mobile-first design, accessibility, and performance using React and Next.js.',
      tags: ['React', 'Next.js', 'Tailwind CSS'],
      link: 'https://github.com/Mr-Potatoe',
    },
    {
      title: 'API Integration Projects',
      desc: 'Designed and integrated RESTful APIs with frontend applications, using Prisma ORM and MySQL for data management.',
      tags: ['Node.js', 'Prisma', 'MySQL', 'REST'],
      link: 'https://github.com/Mr-Potatoe',
    },
    {
      title: 'This Portfolio Website',
      desc: 'A modern, fully responsive portfolio built with Next.js, TypeScript, and Tailwind CSS featuring clean UX and smooth interactions.',
      tags: ['Next.js', 'TypeScript', 'Tailwind', 'Framer Motion'],
      link: 'https://github.com/Mr-Potatoe',
    },
    {
      title: 'Performance & UX Improvements',
      desc: 'Refactored existing codebases to improve usability, visual consistency, cross-browser compatibility, and overall performance.',
      tags: ['React', 'UX/UI', 'Performance'],
      link: 'https://github.com/Mr-Potatoe',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-3xl font-bold text-center mb-4">Featured Projects</h2>
        <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
          Selected work that demonstrates my approach to building practical, user-focused web applications.
        </p>
        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((p) => (
            <div key={p.title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition">
              <h3 className="font-semibold text-xl mb-2">{p.title}</h3>
              <p className="text-slate-600 mb-4 text-sm leading-relaxed">{p.desc}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {p.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-indigo-600 hover:underline"
              >
                View Code →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

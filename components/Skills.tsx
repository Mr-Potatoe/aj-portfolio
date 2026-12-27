export default function Skills() {
  const skills = [
    { category: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Responsive Design'] },
    { category: 'Backend & Data', items: ['Node.js', 'REST APIs', 'MySQL', 'Prisma ORM'] },
    { category: 'Tools & Other', items: ['Git', 'Performance Optimization', 'UX/UI', 'Cross-browser Testing'] },
  ];

  return (
    <section id="skills" className="py-20 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-3xl font-bold text-center mb-4">Tech Stack</h2>
        <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
          Technologies I use to build modern, performant web applications.
        </p>
        <div className="grid gap-8 md:grid-cols-3">
          {skills.map((group) => (
            <div key={group.category} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="font-semibold text-lg mb-4 text-indigo-600">{group.category}</h3>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-slate-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

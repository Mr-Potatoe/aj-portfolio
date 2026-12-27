export default function Experience() {
  const items = [
    {
      role: 'BS Information Systems Instructor',
      place: 'Zamboanga del Sur Provincial Government College – Aurora Campus',
      period: 'August 2025 – December 2025',
      desc: 'Taught IS-related subjects, prepared learning modules, quizzes, and hands-on activities. Guided students in basic programming and web development.',
    },
    {
      role: 'IT Support Intern',
      place: 'Zamboanga del Sur Provincial Government College – Aurora Campus',
      period: 'January 2025 – May 2025',
      desc: 'Assisted with hardware and software troubleshooting, data collection and organization for reports, and small-scale system improvements.',
    },
    {
      role: 'Junior Web Developer',
      place: 'Self-Employed',
      period: 'September 2024 – Present',
      desc: 'Designed and built responsive web applications using modern frameworks. Gathered requirements and delivered tailored solutions. Improved codebases for usability and cross-browser compatibility.',
    },
  ];

  return (
    <section id="experience" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Experience</h2>
        <div className="space-y-8 max-w-3xl mx-auto">
          {items.map((item, i) => (
            <div key={i} className="relative pl-8 border-l-2 border-indigo-200">
              <div className="absolute -left-1.5 top-1.5 h-3 w-3 rounded-full bg-indigo-600" />
              <h3 className="font-semibold text-lg">{item.role}</h3>
              <p className="text-sm text-indigo-600">{item.place}</p>
              <p className="text-sm text-slate-500 mb-2">{item.period}</p>
              <p className="text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

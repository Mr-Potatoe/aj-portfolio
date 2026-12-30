export const profile = {
  name: 'AJ Arns Jayme',
  shortName: 'AJ Arns',
  role: 'Junior Web Developer',
  location: 'Al Nahda, Sharjah, UAE',
  email: 'jaymeajarns@gmail.com',
  github: 'https://github.com/Mr-Potatoe',
  githubHandle: 'Mr-Potatoe',
  avatar: 'https://avatars.githubusercontent.com/u/132731058?v=4',
  availability: 'Available for work',
  summary:
    'BS Information Systems graduate who builds business systems employers can open and review: billing, payroll, accounting, civic records, and operations tools.',
  about: [
    'I design and ship responsive web applications with React, Next.js, TypeScript, and PHP. Most of my recent work is full-stack: authenticated dashboards, MySQL data, reports, and interfaces that staff can use on a phone or a desktop.',
    'My background connects software with real operations. I have taught information systems, supported campus IT, and built client systems for billing, payroll, permits, attendance, and community services.',
  ],
};

export const links = {
  github: profile.github,
  facebook: 'https://www.facebook.com/kenshine.hizaru',
  instagram: 'https://www.instagram.com/frankienstine4',
  stackoverflow: 'https://stackoverflow.com/users/23902760/aj-arns-jayme',
  email: `mailto:${profile.email}`,
};

export const highlights = [
  { label: 'Focus', value: 'Full-stack web apps' },
  { label: 'Education', value: 'BS Information Systems, 2025' },
  { label: 'Eligibility', value: 'Civil Service Professional' },
  { label: 'Public repos', value: '32 on GitHub' },
];

export const skillGroups = [
  {
    category: 'Frontend',
    summary: 'Interfaces for staff, customers, and the public.',
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Material UI', 'Responsive design'],
  },
  {
    category: 'Backend & data',
    summary: 'APIs, databases, and business rules behind the screens.',
    items: ['Node.js', 'REST APIs', 'MySQL', 'mysql2', 'Prisma ORM', 'Supabase', 'PostgreSQL', 'PHP'],
  },
  {
    category: 'Product tools',
    summary: 'The libraries I use to ship complete systems.',
    items: ['TanStack Query', 'Leaflet maps', 'Recharts', 'PDF and Excel export', 'Progressive web apps', 'Git', 'Vercel'],
  },
  {
    category: 'Working strengths',
    summary: 'How I turn a requirement into something people can use.',
    items: ['Requirements gathering', 'Dashboard design', 'Role-based access', 'Report generation', 'Cross-browser checks', 'IT support'],
  },
];

export type Project = {
  title: string;
  category: string;
  summary: string;
  outcome: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
  sourceNote?: string;
};

export const featuredProjects: Project[] = [
  {
    title: 'AUTOCOOL business system',
    category: 'Operations',
    summary:
      'Installable business app for AUTOCOOL. The live system covers day-to-day company work and can be added to a phone home screen or wrapped for staff devices.',
    outcome: 'Shows full-stack delivery for a real operating business, including a mobile install path.',
    tags: ['Next.js', 'TypeScript', 'MySQL', 'TanStack Query', 'MUI'],
    liveUrl: 'https://mui-software-accounting.vercel.app',
    sourceNote: 'Private client repository',
  },
  {
    title: 'AUTO-COOL Billing System',
    category: 'Billing',
    summary:
      'Billing workflow for invoices, customers, collections, expenses, and daily sales reporting. Amounts, profit, and collection totals are calculated in the app.',
    outcome: 'Replaces manual invoice and collection tracking with a dashboard staff can review each day.',
    tags: ['Next.js', 'TypeScript', 'MySQL', 'Reports'],
    liveUrl: 'https://auto-cool-billing-system-v2.vercel.app',
    sourceNote: 'Private client repository',
  },
  {
    title: 'AUTO-COOL Payroll',
    category: 'Payroll',
    summary:
      'Payroll and attendance system for employees, overtime, loans, deductions, and payroll generation, with PDF and Excel export.',
    outcome: 'Gives payroll staff one place to manage attendance, loans, and pay runs.',
    tags: ['Next.js', 'TypeScript', 'MySQL', 'TanStack Query', 'jsPDF'],
    liveUrl: 'https://payroll-autocool.vercel.app',
    sourceNote: 'Private client repository',
  },
  {
    title: 'CHEQUE-MS',
    category: 'Finance',
    summary:
      'Cheque management system with a calendar, status tracking, image capture, reminders, and export tools for Auto-Cool.',
    outcome: 'Makes upcoming and cleared cheques visible without searching through paper records.',
    tags: ['Next.js', 'MUI', 'MySQL', 'PWA', 'TanStack Query'],
    liveUrl: 'https://chequeautocool.vercel.app',
    sourceNote: 'Private client repository',
  },
  {
    title: 'CocoPest Watch',
    category: 'Analytics',
    summary:
      'Coconut pest monitoring and ARIMA forecasting for Aurora, Zamboanga del Sur, with barangay maps, charts, and report export.',
    outcome: 'Turns field survey records into forecasts and map views local officers can review.',
    tags: ['Next.js', 'TypeScript', 'MySQL', 'Leaflet', 'ARIMA', 'Recharts'],
    liveUrl: 'https://aurora-pest-infestation-arima-forec.vercel.app',
    sourceNote: 'Private repository',
  },
  {
    title: 'E-Barangay Records & Appointments',
    category: 'Civic',
    summary:
      'Barangay Dumalinao system for document requests, appointment booking, complaints, and community services, with resident and admin access.',
    outcome: 'Moves barangay requests and appointments into one online workflow.',
    tags: ['Next.js', 'TypeScript', 'Civic systems'],
    liveUrl: 'https://e-barangay-rmoas.vercel.app',
    sourceNote: 'Private repository',
  },
  {
    title: 'Language LearnHub',
    category: 'Product',
    summary:
      'Language learning app for Arabic, Urdu, and Hindi, with lessons, spaced repetition, letter tracing, accounts, streaks, and listening practice.',
    outcome: 'A public full-stack product employers can read in the repository and run locally.',
    tags: ['Next.js', 'MySQL', 'TanStack Query', 'MUI', 'TypeScript'],
    repoUrl: 'https://github.com/Mr-Potatoe/Language-LearnHub',
  },
  {
    title: 'Mobile Tracker',
    category: 'Realtime',
    summary:
      'GPS tracking app with geofencing, multi-device maps, location history, and Supabase authentication.',
    outcome: 'Public repository with a live demo for realtime location features.',
    tags: ['Next.js', 'Supabase', 'Leaflet', 'TanStack Query', 'PWA'],
    liveUrl: 'https://supabase-nextjs-three.vercel.app',
    repoUrl: 'https://github.com/Mr-Potatoe/supabase_nextjs',
  },
];

export const moreSystems: Project[] = [
  {
    title: 'Water Billing SJ',
    category: 'Billing',
    summary: 'Water billing application with a live deployed interface.',
    outcome: 'Utility billing workflow.',
    tags: ['Next.js', 'TypeScript'],
    liveUrl: 'https://water-billing.zakmadicc.com/',
    sourceNote: 'Private repository',
  },
  {
    title: 'Al Sahraa Payroll',
    category: 'Payroll',
    summary: 'Payroll system with employees, attendance, payroll, loans, and settings.',
    outcome: 'Second payroll deployment beyond the AUTO-COOL system.',
    tags: ['Next.js', 'TypeScript'],
    liveUrl: 'https://payroll-al-sahra.vercel.app',
    sourceNote: 'Private repository',
  },
  {
    title: 'SaaS Accounting Software',
    category: 'Accounting',
    summary: 'Multi-tenant UAE accounting platform with VAT and corporate tax tracking.',
    outcome: 'Accounting product aimed at UAE business rules.',
    tags: ['Next.js', 'TypeScript', 'SaaS'],
    liveUrl: 'https://saas-accounting-software.vercel.app',
    sourceNote: 'Private repository',
  },
  {
    title: 'Site Installation Manager',
    category: 'Operations',
    summary: 'Login-based manager for tracking installation sites.',
    outcome: 'Field operations tracking.',
    tags: ['Next.js', 'TypeScript'],
    liveUrl: 'https://site-installation-ms.vercel.app',
    sourceNote: 'Private repository',
  },
  {
    title: 'Midsalip Boarding House System',
    category: 'Civic',
    summary: 'Municipal boarding house registration, monitoring, and compliance.',
    outcome: 'Local government operations tool.',
    tags: ['Next.js', 'TypeScript'],
    liveUrl: 'https://midsalip-bhms-nine.vercel.app',
    sourceNote: 'Private repository',
  },
  {
    title: 'ZDSPGC SmartCode Attendance',
    category: 'Education',
    summary: 'Attendance system for Zamboanga del Sur Provincial Government College.',
    outcome: 'Campus attendance tracking.',
    tags: ['Next.js', 'TypeScript'],
    liveUrl: 'https://midsalip-attendance-tracker-v2.vercel.app',
    sourceNote: 'Private repository',
  },
  {
    title: 'ZDSPDGC Entrance Exam',
    category: 'Education',
    summary: 'Entrance exam registration and login portal for ZDSPDGC.',
    outcome: 'Public repository with a live campus system.',
    tags: ['Next.js', 'Prisma', 'shadcn/ui'],
    liveUrl: 'https://shad-cn-prisma-phi.vercel.app',
    repoUrl: 'https://github.com/Mr-Potatoe/shadCN-prisma',
  },
  {
    title: 'Loan Management System',
    category: 'Finance',
    summary: 'Loan dashboard with analytics and loan management screens.',
    outcome: 'Lending operations interface.',
    tags: ['Next.js', 'MySQL', 'TanStack Query'],
    liveUrl: 'https://lending-ms.vercel.app',
    sourceNote: 'Private repository',
  },
  {
    title: 'FinanceHub',
    category: 'Finance',
    summary: 'Shared finance app for budgets, expenses, savings goals, and partner discussion.',
    outcome: 'Consumer finance product.',
    tags: ['Next.js', 'TypeScript'],
    liveUrl: 'https://finance-appx-pro.vercel.app',
    sourceNote: 'Private repository',
  },
  {
    title: 'Kreme Donuts POS',
    category: 'Retail',
    summary: 'Point-of-sale interface for a donut shop.',
    outcome: 'Retail checkout system.',
    tags: ['Next.js', 'TypeScript'],
    liveUrl: 'https://kreme-donuts-fs.vercel.app',
    sourceNote: 'Private repository',
  },
  {
    title: 'Pig Farm Management',
    category: 'Operations',
    summary: 'Farm dashboard for pig farm operations and monitoring.',
    outcome: 'Agriculture operations system.',
    tags: ['Next.js', 'TypeScript'],
    liveUrl: 'https://pig-farm-ms.vercel.app',
    sourceNote: 'Private repository',
  },
  {
    title: 'Fitness Tracker',
    category: 'Health',
    summary: 'Indoor fitness tracker based on the FITT principle, with registration and health monitoring.',
    outcome: 'Health and workout product.',
    tags: ['Next.js', 'TypeScript'],
    liveUrl: 'https://fitt-app.vercel.app',
    sourceNote: 'Private repository',
  },
];

export type Repo = {
  name: string;
  description: string;
  language: string;
  href: string;
  liveUrl?: string;
  group: 'Full-stack' | 'PHP systems' | 'Web & mobile';
};

export const publicRepos: Repo[] = [
  {
    name: 'Language-LearnHub',
    description: 'Full-stack language learning app with lessons, review, accounts, and listening practice.',
    language: 'TypeScript',
    href: 'https://github.com/Mr-Potatoe/Language-LearnHub',
    group: 'Full-stack',
  },
  {
    name: 'supabase_nextjs',
    description: 'Mobile Tracker: realtime GPS, geofencing, and multi-device maps with Supabase.',
    language: 'TypeScript',
    href: 'https://github.com/Mr-Potatoe/supabase_nextjs',
    liveUrl: 'https://supabase-nextjs-three.vercel.app',
    group: 'Full-stack',
  },
  {
    name: 'shadCN-prisma',
    description: 'ZDSPDGC entrance exam registration system built with Next.js, Prisma, and shadcn/ui.',
    language: 'TypeScript',
    href: 'https://github.com/Mr-Potatoe/shadCN-prisma',
    liveUrl: 'https://shad-cn-prisma-phi.vercel.app',
    group: 'Full-stack',
  },
  {
    name: 'tanstack_template',
    description: 'Next.js starter with TanStack Query and a raw MySQL connection pool.',
    language: 'TypeScript',
    href: 'https://github.com/Mr-Potatoe/tanstack_template',
    liveUrl: 'https://tanstack-template-ten.vercel.app',
    group: 'Full-stack',
  },
  {
    name: 'pet-adoption-system',
    description: 'Pet adoption application built with TypeScript and Next.js.',
    language: 'TypeScript',
    href: 'https://github.com/Mr-Potatoe/pet-adoption-system',
    group: 'Full-stack',
  },
  {
    name: 'aj-portfolio',
    description: 'This portfolio site, built with Next.js, TypeScript, and Tailwind CSS.',
    language: 'TypeScript',
    href: 'https://github.com/Mr-Potatoe/aj-portfolio',
    liveUrl: 'https://aj-portfolio-uonz.vercel.app',
    group: 'Full-stack',
  },
  {
    name: 'next-prisma-db-stack',
    description: 'Next.js and Prisma database stack practice repository.',
    language: 'TypeScript',
    href: 'https://github.com/Mr-Potatoe/next-prisma-db-stack',
    group: 'Full-stack',
  },
  {
    name: 'GROUP6_BLOB',
    description: 'Movie wishlist CRUD application from a group project.',
    language: 'TypeScript',
    href: 'https://github.com/Mr-Potatoe/GROUP6_BLOB',
    group: 'Full-stack',
  },
  {
    name: 'thrift-store-ms',
    description: 'PHP thrift store system with buyer, seller, and admin areas.',
    language: 'PHP',
    href: 'https://github.com/Mr-Potatoe/thrift-store-ms',
    group: 'PHP systems',
  },
  {
    name: 'gym-subscription-system',
    description: 'Gym membership system with plans, payments, roles, and staff access.',
    language: 'PHP',
    href: 'https://github.com/Mr-Potatoe/gym-subscription-system',
    group: 'PHP systems',
  },
  {
    name: 'github-clone',
    description: 'PHP project modeled on a GitHub-style interface.',
    language: 'PHP',
    href: 'https://github.com/Mr-Potatoe/github-clone',
    group: 'PHP systems',
  },
  {
    name: 'fitness_gym',
    description: 'PHP fitness gym management project.',
    language: 'PHP',
    href: 'https://github.com/Mr-Potatoe/fitness_gym',
    group: 'PHP systems',
  },
  {
    name: 'plotmap',
    description: 'Interactive Leaflet map with an image carousel.',
    language: 'Python',
    href: 'https://github.com/Mr-Potatoe/plotmap',
    liveUrl: 'https://plotmap.vercel.app',
    group: 'Web & mobile',
  },
  {
    name: 'HCNS-expo',
    description: 'Expo mobile app project using file-based routing.',
    language: 'TypeScript',
    href: 'https://github.com/Mr-Potatoe/HCNS-expo',
    group: 'Web & mobile',
  },
  {
    name: 'neumorphism',
    description: 'Browser image processing demo with a neumorphic interface.',
    language: 'HTML',
    href: 'https://github.com/Mr-Potatoe/neumorphism',
    liveUrl: 'https://neumorphismimageproc.vercel.app',
    group: 'Web & mobile',
  },
  {
    name: 'websuck-it-game',
    description: 'Browser game with a small Node server.',
    language: 'HTML',
    href: 'https://github.com/Mr-Potatoe/websuck-it-game',
    group: 'Web & mobile',
  },
];

export const experience = [
  {
    role: 'Junior Web Developer',
    place: 'Self-employed',
    period: 'September 2024 – Present',
    points: [
      'Built responsive web applications for clients, from requirements through deployment.',
      'Delivered billing, payroll, accounting, attendance, and civic systems with live demos.',
      'Integrated databases, authentication, reports, and third-party services.',
    ],
  },
  {
    role: 'BS Information Systems Instructor',
    place: 'Zamboanga del Sur Provincial Government College – Aurora Campus',
    period: 'August 2025 – December 2025',
    points: [
      'Taught information systems subjects and prepared modules, quizzes, and lab activities.',
      'Guided students through basic programming and web development tasks.',
    ],
  },
  {
    role: 'IT Support Intern',
    place: 'Zamboanga del Sur Provincial Government College – Aurora Campus',
    period: 'January 2025 – May 2025',
    points: [
      'Supported hardware and software troubleshooting for campus users.',
      'Organized system data for reports and helped with small system improvements.',
    ],
  },
];

export const education = [
  {
    title: 'Bachelor of Science in Information Systems',
    place: 'Zamboanga del Sur Provincial Government College',
    period: '2025',
  },
  {
    title: 'Information and Communication Technology',
    place: 'Aurora Pioneers Memorial College',
    period: '2021',
  },
  {
    title: 'Computer Systems Servicing',
    place: 'Commonwealth National High School',
    period: '2019',
  },
];

export const credentials = [
  {
    title: 'Civil Service Professional Eligibility',
    detail: 'Passed on May 2, 2025',
  },
];

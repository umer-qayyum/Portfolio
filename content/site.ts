/**
 * All site content lives here. Edit this file to update the portfolio.
 * Placeholders in [square brackets] are meant to be replaced with real numbers
 * once you can share them. Clients are intentionally not named.
 */

export type DiagramId = 'multi-tenant' | 'hiring-flow' | 'invoice-pipeline' | 'cron-integration';

export interface CaseStudy {
  slug: string;
  title: string;
  /** Short line shown on cards */
  summary: string;
  client: string;
  sector: string;
  company: string;
  period?: string;
  role: string;
  stack: string[];
  architectureStyle: string;
  problem: string;
  myRole: string[];
  architecture: string[];
  diagram?: DiagramId;
  features: string[];
  outcome: string[];
  link?: { label: string; href: string };
  featured?: boolean;
}

export interface Role {
  company: string;
  title: string;
  start: string;
  end: string;
  location: string;
  summary: string;
  highlights: string[];
  /**
   * Role-level technologies, each traceable to the highlights or the résumé.
   * Project technologies are shown per linked case study instead, so they aren't repeated here.
   */
  stack?: string[];
  caseStudies?: string[];
}

export interface Award {
  /** The large figure shown on the card. */
  mark: string;
  kind: string;
  title: string;
  detail: string;
  year?: string;
  /** Optional link to the related work. */
  href?: string;
}

export const site = {
  name: 'Muhammad Umer',
  shortName: 'Umer',
  title: 'Senior Full Stack Engineer & Team Lead',
  url: 'https://umerdev-portfolio.netlify.app',
  location: 'Lahore, Pakistan',
  timezone: 'UTC+5',
  /** Used to compute years of experience automatically */
  careerStart: '2023-05-01',
  description:
    'Senior Full Stack Engineer & Team Lead building scalable SaaS and enterprise systems for government, aviation and finance clients. TypeScript, Node.js, NestJS, React, PostgreSQL, AWS.',
  links: {
    email: 'mohammedumer3353@gmail.com',
    github: 'https://github.com/umer-qayyum',
    linkedin: 'https://www.linkedin.com/in/muhammad-umer-1921a6281/',
    resume: '/resume.pdf',
  },
  hero: {
    eyebrow: 'Senior Full Stack Engineer & Team Lead',
    /** Each entry is one line of the display headline. */
    headline: ['I build the systems', 'behind government,', 'aviation & finance'],
    intro:
      'Multi-tenant platforms, airline operations and e-invoicing pipelines. I lead the team, own the architecture and stay accountable until it ships.',
    current: { role: 'Team Lead', company: 'Preesoft' },
    /** Hard facts shown in the hero's readout strip. {years} is computed. */
    facts: [
      { value: '{years}+ yrs', label: 'Shipping production systems' },
      { value: 'Team Lead', label: 'Current role at Preesoft' },
      { value: '2nd place', label: 'Beaconhouse Intl. College coding competition' },
    ],
  },
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'multi-tenant-education-platform',
    title: 'Multi-tenant education management platform',
    summary:
      'A ministry-wide platform where every school is an isolated tenant with role-based portals for admins, teachers, students and parents.',
    client: 'Government education ministry',
    sector: 'Education · GovTech',
    company: 'Preesoft',
    role: 'Team Lead',
    stack: ['TypeScript', 'Node.js', 'React', 'Microservices', 'AWS'],
    architectureStyle: 'Microservices on AWS',
    featured: true,
    problem:
      'A government education ministry needed one platform to run [X] schools. Each school needed its own admin, staff and users with fully separated data, while the ministry kept central control over onboarding and oversight.',
    myRole: [
      'Led a team of [X] engineers through design, build and delivery',
      'Owned the multi-tenant architecture and the service boundaries',
      'Presented progress in several stakeholder demos with the client',
    ],
    architecture: [
      'A super admin provisions each school as a tenant, and onboarding emails go out automatically',
      'Each tenant gets an admin, teachers, students and parents, each with its own role-based dashboard',
      'Microservices split by domain, deployed on AWS so they can scale and release independently',
    ],
    diagram: 'multi-tenant',
    features: [
      'Tenant provisioning and lifecycle managed by the super admin',
      'Role-based portals for school admins, teachers, students and parents',
      'Academic management, timetables, assignments and grading',
      'Student performance tracking',
      'AI-assisted tools for paper generation and grading',
    ],
    outcome: [
      'Delivered successfully after several rounds of stakeholder demos',
      '[X] schools / [X] users onboarded',
    ],
  },
  {
    slug: 'airline-operations-platform',
    title: 'Airline operations management platform',
    summary:
      'A central operations hub that brings data from several airline systems together, built on scheduled integrations and a full crew-management module.',
    client: 'Major Asian airline',
    sector: 'Aviation',
    company: 'Preesoft',
    period: '~6 months',
    role: 'Senior Engineer',
    stack: ['NestJS', 'React', 'PostgreSQL', 'Prisma', 'Microservices', 'SFTP'],
    architectureStyle: 'Microservices with cron-based integrations',
    featured: true,
    problem:
      'The airline’s operational data was spread across several separate systems. Planners needed one platform for crew, aircraft and operations that stays in sync with those source systems without anyone running imports by hand.',
    myRole: [
      'Built the integration module: the automated cron jobs that feed the rest of the system',
      'Built the crew management module and contributed to a second large operations module',
      'Worked directly with the client’s engineering team',
    ],
    architecture: [
      'A scheduler triggers integration jobs that pull from the airline’s systems over REST APIs and SFTP',
      'Incoming data is validated, normalized and written to a central PostgreSQL store',
      'Domain modules (crew, operations, reports) read from that single source of truth',
    ],
    diagram: 'cron-integration',
    features: [
      'Crew profiles, crew pairing and tail assignment',
      'Crew training, vacations and allowances',
      'Government and regulatory rules enforcement',
      'Aircraft management and user management',
      'Operational reports',
    ],
    outcome: [
      'Built in about 6 months',
      'We became the client’s preferred vendor',
    ],
  },
  {
    slug: 'airline-e-invoicing',
    title: 'Airline e-invoicing middleware',
    summary:
      'High-volume invoice processing and settlement with several ingestion pipelines, cross-database sync and national e-invoicing compliance.',
    client: 'Major Asian airline',
    sector: 'Aviation · Finance',
    company: 'Preesoft',
    role: 'Senior Full Stack Engineer',
    stack: ['Node.js', 'React', 'PostgreSQL', 'Prisma', 'BigQuery', 'GCP'],
    architectureStyle: 'Data pipelines into a primary PostgreSQL store',
    featured: true,
    problem:
      'The airline had to process and settle large volumes of multi-tenant sales and purchase invoices and submit them to the national e-invoicing authority. The source data came from CSV files, an Oracle system, BigQuery and other databases.',
    myRole: [
      'Built the ingestion pipelines and the cross-database sync',
      'Focused on query and pipeline performance at high volume',
      'Delivered the invoice settlement and management features',
    ],
    architecture: [
      'Ingestion connectors for CSV imports, Oracle, BigQuery and direct database sources',
      'A cross-database pipeline that pulls records from a secondary database into the primary PostgreSQL database',
      'Validation, submission to the tax authority, and PDF generation with cloud storage for accepted invoices',
    ],
    diagram: 'invoice-pipeline',
    features: [
      'Invoice settlement and management for sales and purchase flows',
      'CSV imports and database-to-database sync',
      'Validation before submission to the national e-invoicing system',
      'PDF generation and archival of successful records',
    ],
    outcome: [
      'Highly optimized for volume: [X] invoices processed per [day/month]',
      'Recognized by the client as a successful delivery',
    ],
  },
  {
    slug: 'career-talent-platform',
    title: 'Career & talent platform',
    summary:
      'A professional network where employers and admins post courses and jobs, and candidates move from applying to interview to selection.',
    client: 'Government education stakeholders',
    sector: 'Education · Careers',
    company: 'Preesoft',
    role: 'Senior Full Stack Engineer & Team Lead',
    stack: ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL'],
    architectureStyle: 'Modular monolith',
    problem:
      'The same stakeholders wanted to connect learners with employers: one place for courses, job listings, applications and hiring decisions.',
    myRole: [
      'Owned the architecture and chose a monolith to keep delivery fast',
      'Built the hiring flow from job posting to final selection',
    ],
    architecture: [
      'A monolithic Next.js + NestJS application with role-based access for super admins, admins, employers and candidates',
      'Event-driven email notifications for registrations, enrollments and applications',
    ],
    diagram: 'hiring-flow',
    features: [
      'Courses and job listings posted by employers and admins',
      'Course enrollment and job applications through one portal',
      'Interview scheduling and candidate selection',
      'Automated email notifications at each key step',
    ],
    outcome: ['Delivered to the same stakeholders as the education platform', '[X] employers / [X] candidates on the platform'],
  },
  {
    slug: 'trackstack',
    title: 'TrackStack',
    summary: 'A cross-platform React Native music streaming app powered by SoundCloud.',
    client: 'Product (DesFlex)',
    sector: 'Consumer · Music',
    company: 'DesFlex',
    role: 'Full Stack / Mobile Developer',
    stack: ['React Native', 'TypeScript', 'SoundCloud API'],
    architectureStyle: 'Mobile app on top of the SoundCloud API',
    problem:
      'Build a polished music streaming experience on iOS and Android without running our own content catalog.',
    myRole: ['Built the app in React Native', 'Integrated SoundCloud for the catalog and playback'],
    architecture: [
      'One React Native codebase for iOS and Android',
      'SoundCloud integration for discovering, searching and streaming tracks',
    ],
    features: ['SoundCloud-powered catalog and search', 'Streaming playback', '[Key feature]', '[Key feature]'],
    outcome: ['Shipped on iOS and Android', '[X downloads / rating]'],
  },
  {
    slug: 'toolyfied',
    title: 'Toolyfied & PDF Ease',
    summary:
      'An all-in-one web platform for file conversion and everyday tools, plus PDF Ease, its React Native mobile companion.',
    client: 'Product (DesFlex)',
    sector: 'Productivity · SaaS',
    company: 'DesFlex',
    role: 'Full Stack Developer',
    stack: ['React', 'Node.js', 'React Native', 'i18n'],
    architectureStyle: 'Web platform + mobile app',
    problem:
      'People need quick, dependable file conversion (Word↔PDF, PNG↔PDF and more) without installing heavy desktop software.',
    myRole: ['Built the web platform and its tool suite', 'Built PDF Ease, the React Native mobile version'],
    architecture: [
      'A web platform hosting a growing set of AI and non-AI tools',
      'Localization for multi-language support',
      'PDF Ease mobile app for converting, merging, splitting, organizing and e-signing PDFs',
    ],
    features: [
      'Word↔PDF, PNG↔PDF and other file conversions',
      'Data formatters and content generators',
      'Multi-language interface',
      'Mobile PDF tools: merge, split, organize, e-sign',
    ],
    outcome: ['Live at toolyfied.com', '[X monthly users / conversions]'],
    link: { label: 'toolyfied.com', href: 'https://www.toolyfied.com/' },
  },
];

export const experience: Role[] = [
  {
    company: 'Preesoft',
    title: 'Senior Full Stack Engineer & Team Lead',
    start: 'Dec 2025',
    end: 'Present',
    location: 'Lahore, Pakistan',
    summary:
      'I lead teams and own architecture and delivery on large, business-critical systems for enterprise and government clients.',
    highlights: [
      'Led a team building a multi-tenant education platform for a government ministry (microservices, AWS)',
      'Senior engineer on an airline operations platform; the client made us their preferred vendor',
      'Delivered an airline e-invoicing system with cross-database data pipelines',
      'Took part in client and business development meetings that helped win new projects',
    ],
    caseStudies: [
      'multi-tenant-education-platform',
      'airline-operations-platform',
      'airline-e-invoicing',
      'career-talent-platform',
    ],
  },
  {
    company: 'DesFlex',
    title: 'Full Stack Developer',
    start: 'May 2025',
    end: 'Dec 2025',
    location: 'Lahore, Pakistan',
    summary: 'Built web platforms and cross-platform mobile apps with React Native and Node.js.',
    highlights: [
      'Toolyfied: an all-in-one file conversion web platform, and PDF Ease, its mobile app',
      'TrackStack: a React Native music streaming app integrated with SoundCloud',
      'Client apps, including a digital wills app with RevenueCat subscriptions and a business-ideas app',
      'A simple, user-friendly e-commerce store',
    ],
    stack: ['React Native (CLI & Expo)', 'Node.js', 'Express', 'RevenueCat'],
    caseStudies: ['trackstack', 'toolyfied'],
  },
  {
    company: 'Dzine Media',
    title: 'Full Stack Developer',
    start: 'Jun 2024',
    end: 'May 2025',
    location: 'Faisalabad, Pakistan',
    summary: 'Built CRM and AI SaaS products for international clients.',
    highlights: [
      'Propertyfy: a property management CRM for a Dubai-based client covering renting, buying, selling, rent payments and billing (React, Tailwind, Laravel, SQL)',
      'AI SaaS products: a plagiarism remover, an AI content detector and an AI logo maker',
    ],
    stack: ['React', 'Tailwind CSS', 'Laravel', 'SQL', 'Next.js', 'MongoDB', 'Express', 'Node.js'],
  },
  {
    company: 'TechnoKloud',
    title: 'MERN Stack Developer',
    start: 'May 2023',
    end: 'May 2024',
    location: 'Remote',
    summary: 'Built full stack MERN applications with cross-functional teams.',
    highlights: ['FreshFinds: a MERN e-commerce platform for fresh produce, with dashboards, cart and payments'],
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
  },
];

export const education = {
  degree: 'BS Software Engineering',
  school: 'Government College University Faisalabad',
  years: '2021 – 2025',
};

export interface StackLayer {
  label: string;
  items: string[];
  /** Learning, not yet shipped: shown separately and never counted as evidence. */
  exploring?: boolean;
}

/** The stack, grouped by system layer. Evidence for each item is derived from case studies and roles. */
export const stackLayers: StackLayer[] = [
  { label: 'Interface', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'] },
  { label: 'Mobile', items: ['React Native', 'RevenueCat'] },
  { label: 'Services', items: ['Node.js', 'NestJS', 'Express', 'Laravel', 'REST APIs'] },
  { label: 'Data', items: ['PostgreSQL', 'Prisma', 'BigQuery', 'MongoDB', 'SQL', 'Firebase', 'Supabase'] },
  { label: 'Infrastructure', items: ['AWS', 'GCP', 'Cloudflare', 'Linode'] },
  {
    label: 'Architecture',
    items: ['Microservices', 'Modular monolith', 'Cron orchestration', 'Data pipelines', 'SFTP integrations', 'n8n'],
  },
  { label: 'Exploring', items: ['LLM integrations', 'RAG', 'ML-driven automation'], exploring: true },
];

/**
 * Where a stack item is evidenced beyond an exact name match in a case study or role stack.
 * Each entry points at work whose content states it.
 */
export const stackEvidence: Record<string, { aliases?: string[]; caseStudies?: string[] }> = {
  'React Native': { aliases: ['React Native (CLI & Expo)'] },
  'REST APIs': { caseStudies: ['airline-operations-platform'] },
  'Modular monolith': { caseStudies: ['career-talent-platform'] },
  'Cron orchestration': { caseStudies: ['airline-operations-platform'] },
  'Data pipelines': { caseStudies: ['airline-e-invoicing'] },
  'SFTP integrations': { aliases: ['SFTP'] },
};

export const awards: Award[] = [
  {
    mark: '2nd',
    kind: 'Competition',
    title: '2nd place, coding competition',
    detail: 'Beaconhouse International College coding competition.',
  },
  {
    mark: 'Preferred',
    kind: 'Client outcome',
    title: 'Preferred vendor',
    detail: 'Our delivery on the airline operations platform made us the client’s preferred vendor.',
    href: '/work/airline-operations-platform',
  },
];

export const nav = [
  { label: 'Work', href: '/#work' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Stack', href: '/#stack' },
  { label: 'Contact', href: '/#contact' },
];

export function yearsOfExperience(now = new Date()): string {
  const start = new Date(site.careerStart);
  const years = (now.getTime() - start.getTime()) / (365.25 * 24 * 3600 * 1000);
  return (Math.floor(years * 2) / 2).toString();
}

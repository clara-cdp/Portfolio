import { Brain, CloudUpload, Code2, Database, Palette, Server, ShieldCheck, Terminal } from 'lucide-react';

export const primaryStackCategories = [
  {
    id: 'frontend',
    title: 'FRONTEND',
    icon: Code2,
    color: 'cyan',
    technologies: [
      { name: 'React', showOnMobile: true },
      { name: 'TypeScript', showOnMobile: true },
      { name: 'JavaScript', showOnMobile: false },
      { name: 'HTML & CSS', showOnMobile: false },
      { name: 'Tailwind CSS', showOnMobile: true },
    ],
  },
  {
    id: 'backend',
    title: 'BACKEND & APIS',
    icon: Server,
    color: 'amber',
    technologies: [
      { name: 'PHP', showOnMobile: true },
      { name: 'Laravel', showOnMobile: true },
      { name: 'Node.js', showOnMobile: true },
      { name: 'Express.js', showOnMobile: false },
      { name: 'REST APIs', showOnMobile: true },
      { name: 'MVC', showOnMobile: false },
    ],
  },
  {
    id: 'databases',
    title: 'DATABASES',
    icon: Database,
    color: 'emerald',
    technologies: [
      { name: 'MySQL', showOnMobile: true },
      { name: 'PostgreSQL', showOnMobile: true },
      { name: 'SQLite', showOnMobile: true },
      { name: 'MongoDB', showOnMobile: false },
    ],
  },
  {
    id: 'testing',
    title: 'TESTING & QUALITY',
    icon: ShieldCheck,
    color: 'pink',
    technologies: [
      { name: 'Vitest', showOnMobile: true },
      { name: 'Pest', showOnMobile: true },
      { name: 'PHPUnit', showOnMobile: true },
      { name: 'Playwright', showOnMobile: false },
      { name: 'ESLint', showOnMobile: false },
    ],
  },
  {
    id: 'devops',
    title: 'DEVOPS & TOOLING',
    icon: CloudUpload,
    color: 'blue',
    technologies: [
      { name: 'Git', showOnMobile: true },
      { name: 'GitHub', showOnMobile: true },
      { name: 'Docker', showOnMobile: true },
      { name: 'CI/CD', showOnMobile: true },
      { name: 'Render', showOnMobile: false },
      { name: 'Azure (Fundamentals)', showOnMobile: false },
    ],
  },
  {
    id: 'design',
    title: 'DESIGN & UX',
    icon: Palette,
    color: 'rose',
    technologies: [
      { name: 'Figma', showOnMobile: true },
      { name: 'Adobe Creative Cloud', showOnMobile: true },
      { name: 'Design Systems', showOnMobile: false },
      { name: 'Prototyping', showOnMobile: false },
    ],
  },
] as const;

export const secondaryStackGroups = [
  {
    id: 'ai-assisted-development',
    title: 'AI-Assisted Development',
    icon: Brain,
    color: 'violet',
    technologies: [
      { name: 'OpenAI Codex', showOnMobile: true },
      { name: 'Claude', showOnMobile: true },
      { name: 'Cursor', showOnMobile: true },
      { name: 'LLM Integration', showOnMobile: false },
    ],
  },
  {
    id: 'also-exploring',
    title: 'Also Exploring',
    icon: Terminal,
    color: 'emerald',
    technologies: [
      { name: 'Go', showOnMobile: true },
      { name: 'Java', showOnMobile: true },
      { name: 'Python', showOnMobile: true },
    ],
  },
] as const;

export type StackCategory = (typeof primaryStackCategories)[number] | (typeof secondaryStackGroups)[number];

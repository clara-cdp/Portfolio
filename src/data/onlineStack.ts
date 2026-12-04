import { Brain, CloudUpload, Code2, Database, Palette, Server, ShieldCheck, Terminal } from 'lucide-react';

export const primaryStackCategories = [
  {
    id: 'frontend',
    title: 'FRONTEND',
    icon: Code2,
    color: 'cyan',
    technologies: ['React', 'TypeScript', 'JavaScript', 'HTML & CSS', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    title: 'BACKEND & APIS',
    icon: Server,
    color: 'amber',
    technologies: ['PHP', 'Laravel', 'Node.js', 'Express.js', 'REST APIs', 'MVC'],
  },
  {
    id: 'databases',
    title: 'DATABASES',
    icon: Database,
    color: 'emerald',
    technologies: ['MySQL', 'PostgreSQL', 'SQLite', 'MongoDB'],
  },
  {
    id: 'testing',
    title: 'TESTING & QUALITY',
    icon: ShieldCheck,
    color: 'pink',
    technologies: ['Vitest', 'Pest', 'PHPUnit', 'Playwright', 'ESLint'],
  },
  {
    id: 'devops',
    title: 'DEVOPS & TOOLING',
    icon: CloudUpload,
    color: 'blue',
    technologies: ['Git', 'GitHub', 'Docker', 'CI/CD', 'Render', 'Azure (Fundamentals)'],
  },
  {
    id: 'design',
    title: 'DESIGN & UX',
    icon: Palette,
    color: 'rose',
    technologies: ['Figma', 'Adobe Creative Cloud', 'Design Systems', 'Prototyping'],
  },
] as const;

export const secondaryStackGroups = [
  {
    id: 'ai-assisted-development',
    title: 'AI-Assisted Development',
    icon: Brain,
    color: 'violet',
    technologies: ['OpenAI Codex', 'Claude', 'Cursor', 'LLM Integration'],
  },
  {
    id: 'also-exploring',
    title: 'Also Exploring',
    icon: Terminal,
    color: 'emerald',
    technologies: ['Go', 'Java', 'Python'],
  },
] as const;

export type StackCategory = (typeof primaryStackCategories)[number] | (typeof secondaryStackGroups)[number];

import { stackColors } from './stackColors';

interface TechnologyNuggetProps {
  technology: string;
  tone: keyof typeof stackColors;
}

export default function TechnologyNugget({ technology, tone }: TechnologyNuggetProps) {
  const color = stackColors[tone];

  return (
    <li
      className={`inline-flex items-center rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] tracking-wide text-brand-cream/80 transition-all duration-200 hover:scale-105 hover:shadow-sm sm:text-xs ${color.tagBg} ${color.tagText}`}
    >
      {technology}
    </li>
  );
}

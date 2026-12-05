import { stackColors } from './stackColors';
import './TechnologyNugget.css';

interface TechnologyNuggetProps {
  technology: string;
  tone: keyof typeof stackColors;
  showOnMobile: boolean;
  revealDelay: number;
}

export default function TechnologyNugget({
  technology,
  tone,
  showOnMobile,
  revealDelay,
}: TechnologyNuggetProps) {
  const color = stackColors[tone];
  const visibility = showOnMobile ? 'inline-flex' : 'hidden md:inline-flex';
  const mobileReveal = showOnMobile
    ? 'motion-safe:max-md:group-data-[in-view=false]:opacity-0 motion-safe:max-md:group-data-[in-view=true]:animate-[stack-nugget-in_620ms_ease-out_both]'
    : '';

  return (
    <li
      style={{ animationDelay: `${revealDelay}ms` }}
      className={`${visibility} max-w-full items-center rounded-md border px-2.5 py-1 font-mono text-xs tracking-wide md:border-white/10 md:bg-white/[0.03] md:text-brand-cream/80 md:transition-all md:duration-200 md:hover:scale-105 md:hover:shadow-sm ${color.mobileTag} ${color.tagBg} ${color.tagText} ${mobileReveal}`}
    >
      {technology}
    </li>
  );
}

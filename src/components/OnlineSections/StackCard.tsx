import { useEffect, useRef, useState } from 'react';
import type { StackCategory } from '../../data/onlineStack';
import { stackColors } from './stackColors';
import TechnologyNugget from './TechnologyNugget';

interface StackCardProps {
  category: StackCategory;
  index: number;
  isHovered: boolean;
  isDimmed: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

export default function StackCard({
  category,
  index,
  isHovered,
  isDimmed,
  onMouseEnter,
  onMouseLeave,
}: StackCardProps) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.15, rootMargin: '0px 0px -30px 0px' },
    );

    observer.observe(card);
    return () => observer.unobserve(card);
  }, []);

  const Icon = category.icon;
  const color = stackColors[category.color];
  const opacity = isDimmed ? 'opacity-50' : 'opacity-100';
  const position = isHovered
    ? '-translate-y-2.5 scale-[1.03] z-20 bg-[#0E1424]'
    : `translate-y-0 ${isDimmed ? 'scale-[0.97]' : 'scale-100'} bg-[#0A0E1A]/90`;
  const appearance = isVisible
    ? `${opacity} ${position}`
    : 'opacity-0 scale-75 translate-y-12 pointer-events-none bg-[#0A0E1A]/90';

  return (
    <div
      ref={cardRef}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{
        transitionDelay: isVisible ? `${(index % 3) * 60}ms` : '0ms',
        transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      }}
      className={`group relative cursor-default overflow-hidden rounded-lg border p-5 transition-all duration-500 sm:p-6 lg:px-4 xl:px-6 ${color.border} ${color.borderGlow} ${appearance}`}
    >
      <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/5 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full" />

      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className={`flex shrink-0 items-center justify-center rounded-md border border-white/5 p-2.5 shadow-inner transition-transform duration-300 group-hover:scale-115 group-hover:-rotate-6 ${color.iconBg} ${color.text}`}
          >
            <Icon className="h-5 w-5 transition-transform duration-300 group-hover:rotate-6" aria-hidden="true" />
          </div>
          <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white transition-colors group-hover:text-brand-cyan sm:text-sm lg:text-xs xl:text-sm">
            {category.title}
          </h3>
        </div>

        <div className="relative flex shrink-0 items-center justify-center" aria-hidden="true">
          <span className={`absolute inline-flex h-3 w-3 animate-ping rounded-full opacity-75 ${color.dotBg}`} />
          <span className={`relative block h-2.5 w-2.5 rounded-full ${color.dotBg} ${color.dotGlow}`} />
        </div>
      </div>

      <div className={`my-3.5 h-[1.5px] w-full origin-left transition-all duration-300 group-hover:scale-x-105 ${color.divider}`} />

      <ul className="flex flex-wrap gap-1.5 pt-1">
        {category.technologies.map((technology) => (
          <TechnologyNugget key={technology} technology={technology} tone={category.color} />
        ))}
      </ul>
    </div>
  );
}

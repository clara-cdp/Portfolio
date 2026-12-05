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
  const canObserve = typeof IntersectionObserver !== 'undefined';

  useEffect(() => {
    const card = cardRef.current;
    if (!card || !canObserve) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.15, rootMargin: '0px 0px -30px 0px' },
    );

    observer.observe(card);
    return () => observer.unobserve(card);
  }, [canObserve]);

  const Icon = category.icon;
  const color = stackColors[category.color];
  const opacity = isDimmed ? 'md:opacity-50' : 'md:opacity-100';
  const position = isHovered
    ? 'md:-translate-y-2.5 md:scale-[1.03] md:z-20 md:bg-[#0E1424]'
    : `md:translate-y-0 ${isDimmed ? 'md:scale-[0.97]' : 'md:scale-100'} md:bg-[#0A0E1A]/90`;
  const appearance = isVisible || !canObserve
    ? `${opacity} ${position}`
    : 'md:opacity-0 md:scale-75 md:translate-y-12 md:pointer-events-none md:bg-[#0A0E1A]/90';

  return (
    <div
      ref={cardRef}
      data-in-view={canObserve ? isVisible : undefined}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{
        transitionDelay: isVisible ? `${(index % 3) * 60}ms` : '0ms',
        transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      }}
      className={`group relative min-w-0 md:cursor-default md:overflow-hidden md:rounded-lg md:border md:p-6 md:transition-all md:duration-500 lg:px-4 xl:px-6 ${color.border} ${color.borderGlow} ${appearance}`}
    >
      <div className="pointer-events-none absolute inset-0 hidden -translate-x-full bg-gradient-to-r from-transparent via-white/5 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full md:block" />

      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className={`hidden shrink-0 items-center justify-center rounded-md border border-white/5 p-2.5 shadow-inner transition-transform duration-300 group-hover:scale-115 group-hover:-rotate-6 md:flex ${color.iconBg} ${color.text}`}
          >
            <Icon className="h-5 w-5 transition-transform duration-300 group-hover:rotate-6" aria-hidden="true" />
          </div>
          <h3 id={`stack-${category.id}`} className="font-mono text-xs font-bold uppercase tracking-wider text-white max-md:sr-only md:text-sm md:transition-colors md:group-hover:text-brand-cyan lg:text-xs xl:text-sm">
            {category.title}
          </h3>
        </div>

        <div className="relative hidden shrink-0 items-center justify-center md:flex" aria-hidden="true">
          <span className={`absolute inline-flex h-3 w-3 animate-ping rounded-full opacity-75 ${color.dotBg}`} />
          <span className={`relative block h-2.5 w-2.5 rounded-full ${color.dotBg} ${color.dotGlow}`} />
        </div>
      </div>

      <div className={`my-3.5 hidden h-[1.5px] w-full origin-left transition-all duration-300 group-hover:scale-x-105 md:block ${color.divider}`} />

      <ul role="list" aria-labelledby={`stack-${category.id}`} className="flex flex-wrap gap-1.5 md:pt-1">
        {category.technologies.map(({ name, showOnMobile }, technologyIndex) => (
          <TechnologyNugget
            key={name}
            technology={name}
            tone={category.color}
            showOnMobile={showOnMobile}
            revealDelay={index * 30 + technologyIndex * 45}
          />
        ))}
      </ul>
    </div>
  );
}

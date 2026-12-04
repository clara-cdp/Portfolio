import { useState } from 'react';
import { primaryStackCategories, secondaryStackGroups } from '../../data/onlineStack';
import StackCard from './StackCard';

export default function StackSection() {
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  return (
    <section
      id="stack"
      className="max-w-7xl mx-auto w-full px-6 sm:px-8 md:px-16 lg:px-24 py-12 md:py-24 relative overflow-hidden select-none max-md:scroll-mt-24"
    >
      <div className="absolute inset-0 bg-[radial-gradient(#17d0d0_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.04] pointer-events-none" />

      <div className="mb-6 flex items-center gap-3 font-mono text-xs tracking-[0.2em] max-md:flex-wrap max-md:gap-y-1 sm:text-sm md:mb-12">
        <span className="text-brand-cyan font-bold uppercase flex items-center gap-2 max-md:whitespace-nowrap">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="animate-ping absolute hidden h-full w-full rounded-full bg-brand-cyan/70 opacity-75 md:inline-flex" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-cyan" />
          </span>
          01 - STACK &gt;
        </span>
        <span className="text-brand-cream/90 font-medium max-md:tracking-wider">
          All Systems Operational
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 md:auto-rows-fr md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {[...primaryStackCategories, ...secondaryStackGroups].map((category, index) => (
          <StackCard
            key={category.id}
            category={category}
            index={index}
            isHovered={hoveredCardId === category.id}
            isDimmed={hoveredCardId !== null && hoveredCardId !== category.id}
            onMouseEnter={() => setHoveredCardId(category.id)}
            onMouseLeave={() => setHoveredCardId(null)}
          />
        ))}
      </div>
    </section>
  );
}

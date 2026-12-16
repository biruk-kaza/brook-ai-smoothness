import React from 'react';

interface SubPageHeroProps {
  title: string;
  description: string;
  /** Accepted for backwards compatibility; the design does not use eyebrow labels. */
  badge?: string;
}

export const SubPageHero: React.FC<SubPageHeroProps> = ({ title, description }) => (
  <section className="relative overflow-hidden pt-32 pb-14 md:pt-44 md:pb-20">
    <svg aria-hidden="true" viewBox="0 0 320 240" fill="none" className="pointer-events-none absolute right-0 top-20 hidden h-64 text-primary/40 lg:block" stroke="currentColor">
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path key={i} className="stream-draw" pathLength={1} d={`M0 ${20 + i * 34} C 130 ${20 + i * 34}, 150 ${108 + i * 4}, 320 ${108 + i * 4}`} />
      ))}
    </svg>
    <div className="container-custom grid gap-6 md:grid-cols-12 md:gap-8">
      <h1 className="display-xl md:col-span-8 !text-[2.5rem] md:!text-[4.25rem]">{title}</h1>
      <p className="lede md:col-span-6 md:col-start-1">{description}</p>
    </div>
  </section>
);

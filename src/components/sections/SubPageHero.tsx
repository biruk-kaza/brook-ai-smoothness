import React from 'react';
import { BrookLines } from '@/components/BrookLines';

interface SubPageHeroProps {
  title: string;
  description: string;
  eyebrow?: string;
  /** Kept for backwards compatibility. */
  badge?: string;
}

export const SubPageHero: React.FC<SubPageHeroProps> = ({ title, description, eyebrow }) => (
  <section className="relative overflow-hidden pb-14 pt-32 md:pb-20 md:pt-40">
    <BrookLines
      variant="page-header"
      className="absolute right-0 top-20 hidden h-56 w-[360px] lg:block"
    />
    <div className="container-custom relative grid gap-6 md:grid-cols-12 md:gap-8">
      <div className="md:col-span-9">
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h1 className="display-xl">{title}</h1>
        <p className="lede mt-6">{description}</p>
      </div>
    </div>
  </section>
);

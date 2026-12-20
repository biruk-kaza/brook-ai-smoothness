import React from 'react';
import { usePageMeta } from '@/hooks/usePageMeta';

interface SubPageHeroProps {
  title: string;
  description: string;
}

export const SubPageHero: React.FC<SubPageHeroProps> = ({ title, description }) => {
  usePageMeta(title);
  return (
    <section className="pt-32 pb-6 md:pt-44 md:pb-10">
      <div className="container-custom">
        <h1 className="display-xl max-w-[18ch]">{title}</h1>
        <p className="lede mt-6">{description}</p>
      </div>
    </section>
  );
};

import { ProcessSection } from '@/components/sections/ProcessSection';
import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { CTASection } from '@/components/sections/CTASection';
import { SubPageHero } from '@/components/sections/SubPageHero';
import { useCopy } from '@/hooks/useSiteCopy';

const Testimonials: React.FC = () => {
  const { c } = useCopy();
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <SubPageHero
          title={c('testimonials.title')}
          description={c('testimonials.description')}
        />
        <TestimonialsSection showHeading={false} />
        <CTASection />
        <ProcessSection />
      </main>
      <Footer />
    </div>
  );
};

export default Testimonials;

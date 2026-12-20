import { ProcessSection } from '@/components/sections/ProcessSection';
import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/sections/Hero';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { PricingSection } from '@/components/sections/PricingSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { CTASection } from '@/components/sections/CTASection';
import { usePageMeta } from '@/hooks/usePageMeta';

const Index: React.FC = () => {
  usePageMeta();
  return (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main>
      <Hero />
      <ServicesSection />
      <ProcessSection />
      <TestimonialsSection hideWhenEmpty />
      <PricingSection />
      <CTASection />
    </main>
    <Footer />
  </div>
  );
};

export default Index;

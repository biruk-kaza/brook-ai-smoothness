import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/sections/Hero';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { PricingSection } from '@/components/sections/PricingSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { CTASection } from '@/components/sections/CTASection';

const Index: React.FC = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main id="main-content">
      <Hero />
      <ServicesSection />
      <TestimonialsSection />
      <PricingSection />
      <CTASection />
    </main>
    <Footer />
  </div>
);

export default Index;

import { ProcessSection } from '@/components/sections/ProcessSection';
import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { CTASection } from '@/components/sections/CTASection';
import { SubPageHero } from '@/components/sections/SubPageHero';
import { useLanguage } from '@/contexts/LanguageContext';

const Testimonials: React.FC = () => {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <SubPageHero
          badge={t({ en: 'Client Outcomes', am: 'የደንበኛ ውጤቶች' })}
          title={t({ en: 'Working with us', am: 'ከእኛ ጋር መስራት' })}
          description={t({
            en: 'Real feedback from businesses running BROOK AI automations and custom web platforms.',
            am: 'የብሩክ AI አውቶሜሽን እና የድር መድረኮችን ከሚጠቀሙ ንግዶች የተሰጡ አስተያየቶች።',
          })}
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

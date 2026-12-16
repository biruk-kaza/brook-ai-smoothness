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
    <div className="min-h-screen bg-[var(--paper)]">
      <Navbar />
      <main id="main-content">
        <SubPageHero
          eyebrow={t({ en: 'Testimonials', am: 'ምስክርነቶች' })}
          title={t({ en: 'Working with us', am: 'ከእኛ ጋር መስራት' })}
          description={t({
            en: 'What to expect from a BROOK AI project.',
            am: 'ከብሩክ AI ፕሮጀክት ምን እንደሚጠብቁ።',
          })}
        />
        <TestimonialsSection showHeading={false} />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Testimonials;

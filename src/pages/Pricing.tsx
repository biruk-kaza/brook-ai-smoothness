import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { PricingSection } from '@/components/sections/PricingSection';
import { CTASection } from '@/components/sections/CTASection';
import { useCopy } from '@/hooks/useSiteCopy';
import type { Bi } from '@/config/editable';
import { SubPageHero } from '@/components/sections/SubPageHero';

const Pricing: React.FC = () => {
  const { c, list, pick } = useCopy();

  const faqs = list<{ q: Bi; a: Bi }>('pricing.faqs');

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <SubPageHero
          title={c('pricing.title')}
          description={c('pricing.description')}
        />

        <PricingSection showHeading={false} />

        {faqs.length > 0 && (
          <section className="section-padding" aria-labelledby="faq-heading">
            <div className="container-custom grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 id="faq-heading" className="display-lg mt-2 !text-2xl md:!text-3xl">{c('pricing.faq_heading')}</h2>
              </div>
              <Accordion type="single" collapsible className="lg:col-span-8">
                {faqs.map((faq, i) => (
                  <AccordionItem key={i} value={`faq-${i}`}>
                    <AccordionTrigger className="py-6 text-left text-lg font-medium">{pick(faq.q)}</AccordionTrigger>
                    <AccordionContent className="text-base text-muted-foreground">{pick(faq.a)}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>
        )}

        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Pricing;

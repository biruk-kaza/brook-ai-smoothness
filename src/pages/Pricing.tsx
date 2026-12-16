import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { PricingSection } from '@/components/sections/PricingSection';
import { CTASection } from '@/components/sections/CTASection';
import { useLanguage } from '@/contexts/LanguageContext';
import { SubPageHero } from '@/components/sections/SubPageHero';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const Pricing: React.FC = () => {
  const { t } = useLanguage();

  const faqs = [
    {
      q: { en: "Can I switch plans later?", am: "በኋላ ዕቅዶችን መቀየር እችላለሁ?" },
      a: {
        en: "Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.",
        am: "አዎ፣ በማንኛውም ጊዜ ዕቅድዎን ማሻሻል ወይም መቀነስ ይችላሉ። ለውጦች በሚቀጥለው የክፍያ ዑደትዎ ውስጥ ይንጸባረቃሉ።",
      },
    },
    {
      q: { en: "What payment methods do you accept?", am: "ምን የክፍያ ዘዴዎችን ይቀበላሉ?" },
      a: {
        en: "We accept bank transfers, mobile money (TeleBirr, CBE Birr), and international payments via card.",
        am: "የባንክ ዝውውሮችን፣ የሞባይል ገንዘብ (ቴሌብር፣ CBE ብር) እና በካርድ አለምአቀፍ ክፍያዎችን እንቀበላለን።",
      },
    },
    {
      q: { en: "Is there a minimum contract period?", am: "ዝቅተኛ የውል ጊዜ አለ?" },
      a: {
        en: "Our Starter and Professional plans are month-to-month. Enterprise agreements typically have a 12-month minimum.",
        am: "የጀማሪ እና ፕሮፌሽናል ዕቅዶቻችን ወር በወር ናቸው። የኢንተርፕራይዝ ስምምነቶች በተለምዶ 12 ወር ዝቅተኛ አላቸው።",
      },
    },
    {
      q: { en: "Do you offer custom solutions?", am: "ብጁ መፍትሄዎችን ይሰጣሉ?" },
      a: {
        en: "Absolutely! Contact us to discuss your specific needs and we'll create a tailored package for your business.",
        am: "በፍጹም! የተለዩ ፍላጎቶችዎን ለመወያየት ያግኙን እና ለንግድዎ የተበጀ ፓኬጅ እንፈጥራለን።",
      },
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--paper)]">
      <Navbar />
      <main id="main-content">
        <SubPageHero
          eyebrow={t({ en: 'Pricing', am: 'ዋጋ' })}
          title={t({ en: 'Pricing', am: 'ዋጋ' })}
          description={t({
            en: 'Choose the plan that fits your business. All prices are in Ethiopian birr.',
            am: 'ለንግድዎ የሚስማማውን ዕቅድ ይምረጡ። ሁሉም ዋጋዎች በኢትዮጵያ ብር ናቸው።',
          })}
        />

        <PricingSection showHeading={false} />

        <section className="section-padding border-t border-[var(--hairline)]" aria-labelledby="faq-heading">
          <div className="container-custom grid gap-10 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-4">
              <p className="eyebrow mb-3">{t({ en: 'FAQ', am: 'ጥያቄዎች' })}</p>
              <h2 id="faq-heading" className="display-md">
                {t({ en: 'Common questions', am: 'በተደጋጋሚ የሚጠየቁ ጥያቄዎች' })}
              </h2>
            </div>

            <div className="md:col-span-7 md:col-start-6">
              <Accordion type="single" collapsible className="border-t border-[var(--hairline)]">
                {faqs.map((faq, index) => (
                  <AccordionItem key={faq.q.en} value={`faq-${index}`}>
                    <AccordionTrigger>{t(faq.q)}</AccordionTrigger>
                    <AccordionContent>{t(faq.a)}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Pricing;

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { PricingSection } from '@/components/sections/PricingSection';
import { CTASection } from '@/components/sections/CTASection';
import { useLanguage } from '@/contexts/LanguageContext';
import { SubPageHero } from '@/components/sections/SubPageHero';

const Pricing: React.FC = () => {
  const { t } = useLanguage();

  const faqs = [
    {
      q: { en: "Can I switch plans later?", am: "በኋላ ዕቅዶችን መቀየር እችላለሁ?" },
      a: { en: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect on your next billing cycle.", am: "አዎ፣ በማንኛውም ጊዜ ዕቅድዎን ማሻሻል ወይም መቀነስ ይችላሉ። ለውጦች በሚቀጥለው የክፍያ ዑደትዎ ውስጥ ይንጸባረቃሉ።" }
    },
    {
      q: { en: "What payment methods do you accept?", am: "ምን የክፍያ ዘዴዎችን ይቀበላሉ?" },
      a: { en: "We accept Ethiopian bank transfers, mobile money (TeleBirr, CBE Birr), and international card payments.", am: "የባንክ ዝውውሮችን፣ የሞባይል ገንዘብ (ቴሌብር፣ CBE ብር) እና በካርድ አለምአቀፍ ክፍያዎችን እንቀበላለን።" }
    },
    {
      q: { en: "Is there a minimum contract period?", am: "ዝቅተኛ የውል ጊዜ አለ?" },
      a: { en: "Starter and Professional plans are month-to-month. Enterprise agreements typically include a 12-month commitment.", am: "የጀማሪ እና ፕሮፌሽናል ዕቅዶቻችን ወር በወር ናቸው። የኢንተርፕራይዝ ስምምነቶች በተለምዶ 12 ወር ዝቅተኛ አላቸው።" }
    },
    {
      q: { en: "Do you offer custom solutions?", am: "ብጁ መፍትሄዎችን ይሰጣሉ?" },
      a: { en: "Yes. Reach out with your workflow requirements and we will scope a tailored architecture and delivery schedule.", am: "በፍጹም! የስራ ፍሰት ፍላጎቶችዎን ይንገሩን እና ለንግድዎ የተበጀ መፍትሄ እናዘጋጃለን።" }
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <SubPageHero
          title={t({ en: 'Transparent Pricing', am: 'ግልጽ ዋጋ' })}
          description={t({
            en: 'Choose the tier that matches your operational scale. All standard plans are billed in Ethiopian birr.',
            am: 'ለንግድዎ የሚስማማውን ዕቅድ ይምረጡ። ሁሉም ዋጋዎች በኢትዮጵያ ብር ናቸው።',
          })}
        />

        <PricingSection showHeading={false} />

        <section className="section-padding" aria-labelledby="faq-heading">
          <div className="container-custom grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 id="faq-heading" className="display-lg mt-2 !text-2xl md:!text-3xl">
                {t({ en: 'Common questions', am: 'በተደጋጋሚ የሚጠየቁ ጥያቄዎች' })}
              </h2>
            </div>
            <Accordion type="single" collapsible className="lg:col-span-8">
              {faqs.map((faq) => (
                <AccordionItem key={faq.q.en} value={faq.q.en}>
                  <AccordionTrigger className="py-6 text-left text-lg font-medium">{t(faq.q)}</AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground">{t(faq.a)}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Pricing;

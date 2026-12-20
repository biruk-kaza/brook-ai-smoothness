import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCopy } from '@/hooks/useSiteCopy';
import { Glyph } from '@/components/sections/ServicesSection';
import { CTASection } from '@/components/sections/CTASection';
import { useServicesContent, useServiceItems } from '@/hooks/useSiteContent';
import { SubPageHero } from '@/components/sections/SubPageHero';
import { Button } from '@/components/ui/button';

const Services: React.FC = () => {
  const { language } = useLanguage();
  const { c } = useCopy();
  const { data: pageContent } = useServicesContent();
  const { data: serviceItems } = useServiceItems();

  const safeContent = pageContent || {
    title_en: 'Our Services',
    title_am: 'አገልግሎቶቻችን',
    description_en: 'Comprehensive AI automation, strategic consulting, and web engineering designed for measurable growth.',
    description_am: 'ለሚለካ እድገት የተነደፉ የAI አውቶሜሽን፣ ስትራቴጂካዊ አማካሪነት እና የድር ልማት መፍትሄዎች።',
  };
  const pick = (en: string, am: string) => (language === 'am' ? am : en);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <SubPageHero
          title={pick(safeContent.title_en, safeContent.title_am)}
          description={pick(safeContent.description_en, safeContent.description_am)}
        />

        <section className="section-padding">
          <div className="container-custom">
            {serviceItems?.map((service) => {
              const features = language === 'am' ? service.features_am : service.features_en;
              return (
                <article
                  key={service.id}
                  className="grid gap-8 border-t border-border py-14 md:grid-cols-12"
                >
                  <div className="md:col-span-6 md:sticky md:top-28 md:self-start">
                    <div className="inline-flex size-10 items-center justify-center rounded-lg bg-primary/10">
                      <Glyph name={service.title_en} icon={service.icon} />
                    </div>
                    <h2 className="display-lg mt-5 !text-2xl md:!text-3xl">
                      {pick(service.title_en, service.title_am)}
                    </h2>
                    <p className="mt-4 max-w-[50ch] text-sm leading-relaxed text-muted-foreground md:text-base">
                      {pick(service.full_desc_en, service.full_desc_am)}
                    </p>
                    <Button asChild variant="outline" className="mt-6">
                      <Link to={`/services/${service.id}`}>
                        {c('ui.learnMore')}
                        <ArrowRight className="size-4" />
                      </Link>
                    </Button>
                  </div>

                  <div className="md:col-span-5 md:col-start-8">
                    <h3 className="text-sm text-muted-foreground">
                      {c('ui.features')}
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {features?.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-foreground">
                          <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Services;

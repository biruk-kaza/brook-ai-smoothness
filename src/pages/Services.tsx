import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Loader2 } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { uiStrings } from '@/config/content';
import { Glyph } from '@/components/sections/ServicesSection';
import { CTASection } from '@/components/sections/CTASection';
import { useServicesContent, useServiceItems } from '@/hooks/useSiteContent';
import { SubPageHero } from '@/components/sections/SubPageHero';

const Services: React.FC = () => {
  const { t, language } = useLanguage();
  const { data: pageContent, isLoading: contentLoading } = useServicesContent();
  const { data: serviceItems, isLoading: itemsLoading } = useServiceItems();

  if (!pageContent && (contentLoading || itemsLoading)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background" role="status" aria-label="Loading">
        <Loader2 className="size-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  const safeContent = pageContent || {
    title_en: 'Our Services',
    title_am: 'አገልግሎቶቻችን',
    description_en: 'Comprehensive AI and technology solutions designed to accelerate your business growth and digital transformation.',
    description_am: 'የንግድ እድገትዎን እና ዲጂታል ለውጥን ለማፋጠን የተነደፉ ሁሉን አቀፍ AI እና የቴክኖሎጂ መፍትሄዎች።',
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

        <section className="border-t border-border">
          <div className="container-custom">
            <ul className="rule-list">
              {serviceItems?.map((service) => {
                const features = language === 'am' ? service.features_am : service.features_en;
                return (
                  <li key={service.id} className="grid gap-8 py-12 md:grid-cols-12 md:gap-8 md:py-20">
                    <div className="md:col-span-6">
                      <Glyph name={service.title_en} />
                      <h2 className="display-lg !text-[2rem] md:!text-[3rem]">{pick(service.title_en, service.title_am)}</h2>
                      <p className="mt-6 max-w-[52ch] text-muted-foreground">
                        {pick(service.full_desc_en, service.full_desc_am)}
                      </p>
                      <Link
                        to={`/services/${service.id}`}
                        className="group mt-8 inline-flex items-center gap-2 py-1 text-[0.95rem]"
                      >
                        <span className="link-underline group-hover:bg-[length:100%_1px]">{t(uiStrings.learnMore)}</span>
                        <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" />
                      </Link>
                    </div>

                    <div className="md:col-span-5 md:col-start-8">
                      <h3 className="font-sans text-sm text-muted-foreground">{t(uiStrings.features)}</h3>
                      <ul className="rule-list mt-4 border-y border-border">
                        {features?.map((feature, i) => (
                          <li key={i} className="py-3 text-[0.95rem]">{feature}</li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Services;

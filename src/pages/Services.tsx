import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { uiStrings } from '@/config/content';
import { ServiceIcon } from '@/components/sections/ServicesSection';
import { CTASection } from '@/components/sections/CTASection';
import { useServicesContent, useServiceItems } from '@/hooks/useSiteContent';
import { SubPageHero } from '@/components/sections/SubPageHero';

const Services: React.FC = () => {
  const { t, language } = useLanguage();
  const { data: pageContent, isLoading: contentLoading } = useServicesContent();
  const { data: serviceItems, isLoading: itemsLoading } = useServiceItems();

  const safeContent = pageContent || {
    title_en: 'Our Services',
    title_am: 'አገልግሎቶቻችን',
    description_en:
      'Comprehensive AI and technology solutions designed to accelerate your business growth and digital transformation.',
    description_am:
      'የንግድ እድገትዎን እና ዲጂታል ለውጥን ለማፋጠን የተነደፉ ሁሉን አቀፍ AI እና የቴክኖሎጂ መፍትሄዎች።',
  };
  const pick = (en: string, am: string) => (language === 'am' ? am : en);

  return (
    <div className="min-h-screen bg-[var(--paper)]">
      <Navbar />
      <main id="main-content">
        <SubPageHero
          eyebrow={t({ en: 'Capabilities', am: 'አገልግሎቶች' })}
          title={pick(safeContent.title_en, safeContent.title_am)}
          description={pick(safeContent.description_en, safeContent.description_am)}
        />

        <section className="border-t border-[var(--hairline)]">
          <div className="container-custom">
            {!pageContent && (contentLoading || itemsLoading) ? (
              <div className="rule-list">
                {[0, 1, 2].map((n) => (
                  <div key={n} className="grid gap-8 py-16 md:grid-cols-12">
                    <div className="space-y-4 md:col-span-5">
                      <div className="h-12 w-12 animate-pulse bg-[var(--paper-2)]" />
                      <div className="h-9 w-56 animate-pulse bg-[var(--paper-2)]" />
                      <div className="h-20 w-full animate-pulse bg-[var(--paper-2)]" />
                    </div>
                    <div className="space-y-4 md:col-span-6 md:col-start-7">
                      {[0, 1, 2, 3].map((r) => (
                        <div key={r} className="h-10 w-full animate-pulse bg-[var(--paper-2)]" />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <ul className="rule-list">
                {serviceItems?.map((service) => {
                  const features = language === 'am' ? service.features_am : service.features_en;
                  return (
                    <li
                      key={service.id}
                      className="grid gap-10 py-14 md:grid-cols-12 md:gap-8 md:py-24"
                    >
                      {/* Sticky left column */}
                      <div className="group md:sticky md:top-28 md:col-span-5 md:self-start">
                        <ServiceIcon name={service.title_en} />
                        <h2 className="display-lg mt-5">
                          {pick(service.title_en, service.title_am)}
                        </h2>
                        <p className="mt-5 text-[var(--ink-2)]">
                          {pick(service.full_desc_en, service.full_desc_am)}
                        </p>
                        <Link
                          to={`/services/${service.id}`}
                          className="mt-7 inline-flex min-h-11 items-center gap-2 text-[15px] font-medium text-[var(--ink)]"
                        >
                          <span className="link-underline py-1">{t(uiStrings.learnMore)}</span>
                          <ArrowRight
                            className="size-4 transition-transform duration-200 ease-brook group-hover:translate-x-1"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </Link>
                      </div>

                      {/* Right feature list of hairline-separated rows */}
                      <div className="md:col-span-6 md:col-start-7">
                        <h3 className="font-sans text-[13px] font-medium text-[var(--ink-2)]">
                          {t(uiStrings.features)}
                        </h3>
                        <ul className="rule-list mt-4 border-y border-[var(--hairline)]">
                          {features?.map((feature, i) => (
                            <li
                              key={i}
                              className="flex items-baseline justify-between gap-6 py-4 transition-colors duration-150 hover:bg-[var(--paper-2)]"
                            >
                              <span className="text-[16px] text-[var(--ink)]">{feature}</span>
                              <span className="font-sans text-[13px] tabular-nums text-[var(--ink-3)]">
                                0{i + 1}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Services;

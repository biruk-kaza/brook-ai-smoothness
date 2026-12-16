import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { services, uiStrings } from '@/config/content';
import { useServiceItems } from '@/hooks/useSiteContent';
import { CTASection } from '@/components/sections/CTASection';
import { ServiceIcon } from '@/components/sections/ServicesSection';
import { BrookLines } from '@/components/BrookLines';

const steps = [
  { title: { en: 'Discovery', am: 'ግኝት' }, desc: { en: 'Understanding your needs and goals', am: 'ፍላጎቶችዎን እና ግቦችዎን መረዳት' } },
  { title: { en: 'Strategy', am: 'ስትራቴጂ' }, desc: { en: 'Developing a customized plan', am: 'ብጁ እቅድ ማዘጋጀት' } },
  { title: { en: 'Implementation', am: 'ትግበራ' }, desc: { en: 'Building and deploying solutions', am: 'መፍትሄዎችን መገንባት እና ማሰማራት' } },
  { title: { en: 'Support', am: 'ድጋፍ' }, desc: { en: 'Ongoing maintenance and optimization', am: 'ቀጣይ ጥገና እና ማመቻቸት' } },
];

const ServiceDetail: React.FC = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const { t, language } = useLanguage();
  const { data: dynamicServices } = useServiceItems();

  const matchedDynamic = dynamicServices?.find((s) => s.id === serviceId);
  const matchedStatic = services.find((s) => s.id === serviceId);

  const service = matchedDynamic
    ? {
        title: language === 'am' ? matchedDynamic.title_am : matchedDynamic.title_en,
        fullDesc: language === 'am' ? matchedDynamic.full_desc_am : matchedDynamic.full_desc_en,
        features: (language === 'am' ? matchedDynamic.features_am : matchedDynamic.features_en) ?? [],
        iconName: matchedDynamic.title_en,
      }
    : matchedStatic
      ? {
          title: t(matchedStatic.title),
          fullDesc: t(matchedStatic.fullDesc),
          features: matchedStatic.features[language],
          iconName: matchedStatic.title.en,
        }
      : null;

  if (!service) {
    return (
      <div className="min-h-screen bg-[var(--paper)]">
        <Navbar />
        <main id="main-content" className="container-custom pb-32 pt-40 text-center">
          <BrookLines variant="empty" className="mb-8" />
          <h1 className="display-lg mx-auto max-w-[18ch]">
            {t({ en: 'Service not found', am: 'አገልግሎት አልተገኘም' })}
          </h1>
          <Button asChild variant="outline" size="lg" className="mt-10">
            <Link to="/services">
              <ArrowLeft strokeWidth={1.5} />
              {t({ en: 'Back to services', am: 'ወደ አገልግሎቶች ተመለስ' })}
            </Link>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--paper)]">
      <Navbar />
      <main id="main-content">
        <section className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-40">
          <BrookLines
            variant="page-header"
            className="absolute right-0 top-20 hidden h-56 w-[360px] lg:block"
          />
          <div className="container-custom relative">
            <Link
              to="/services"
              className="inline-flex min-h-11 items-center gap-2 text-sm text-[var(--ink-2)] hover:text-[var(--ink)]"
            >
              <ArrowLeft className="size-4" strokeWidth={1.5} />
              <span className="link-underline py-1">{t({ en: 'All services', am: 'ሁሉም አገልግሎቶች' })}</span>
            </Link>

            <div className="mt-8 grid gap-12 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-6">
                <div className="mb-5">
                  <ServiceIcon name={service.iconName} />
                </div>
                <h1 className="display-xl">{service.title}</h1>
                <p className="lede mt-8">{service.fullDesc}</p>
                <Button asChild size="lg" className="mt-10">
                  <Link to="/contact">
                    {t(uiStrings.getStarted)}
                    <ArrowRight />
                  </Link>
                </Button>
              </div>

              <div className="md:col-span-5 md:col-start-8">
                <h2 className="font-sans text-[13px] font-medium text-[var(--ink-2)]">
                  {t({ en: "What's included", am: 'የተካተተ' })}
                </h2>
                <ul className="rule-list mt-4 border-y border-[var(--hairline)]">
                  {service.features.map((feature, i) => (
                    <li key={feature} className="flex items-baseline justify-between gap-4 py-4">
                      <span className="text-[16px] text-[var(--ink)]">{feature}</span>
                      <span className="font-sans text-[13px] tabular-nums text-[var(--ink-3)]">
                        0{i + 1}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding border-t border-[var(--hairline)]" aria-labelledby="process-heading">
          <div className="container-custom">
            <p className="eyebrow mb-3">{t({ en: 'Process', am: 'አሰራር' })}</p>
            <h2 id="process-heading" className="display-lg">
              {t({ en: 'How we work', am: 'እንዴት እንደምንሰራ' })}
            </h2>
            <ol className="mt-14 grid gap-10 md:mt-20 md:grid-cols-4 md:gap-8">
              {steps.map((step, i) => (
                <li key={step.title.en} className="border-t border-[var(--ink)] pt-5">
                  <span className="text-[13px] tabular-nums text-[var(--ink-3)]">0{i + 1}</span>
                  <h3 className="display-md mt-3 text-[var(--ink)]">{t(step.title)}</h3>
                  <p className="mt-3 text-[var(--ink-2)]">{t(step.desc)}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default ServiceDetail;

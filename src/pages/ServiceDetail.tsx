import { ProcessSection } from '@/components/sections/ProcessSection';
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { services } from '@/config/content';
import { useCopy } from '@/hooks/useSiteCopy';
import { usePageMeta } from '@/hooks/usePageMeta';
import { CTASection } from '@/components/sections/CTASection';
import { useServiceItems } from '@/hooks/useSiteContent';


const ServiceDetail: React.FC = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const { t, language } = useLanguage();
  const { c } = useCopy();
  const { data: dynamicServices } = useServiceItems();

  const matchedDynamic = dynamicServices?.find((s) => s.id === serviceId);
  const matchedStatic = services.find((s) => s.id === serviceId);

  const service = matchedDynamic
    ? {
        title: language === 'am' ? matchedDynamic.title_am : matchedDynamic.title_en,
        fullDesc: language === 'am' ? matchedDynamic.full_desc_am : matchedDynamic.full_desc_en,
        features: (language === 'am' ? matchedDynamic.features_am : matchedDynamic.features_en) ?? [],
      }
    : matchedStatic
      ? {
          title: t(matchedStatic.title),
          fullDesc: t(matchedStatic.fullDesc),
          features: matchedStatic.features[language],
        }
      : null;

  usePageMeta(service?.title);

  if (!service) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container-custom pt-36 pb-32">
          <h1 className="display-lg">{t({ en: 'Service not found', am: 'አገልግሎት አልተገኘም' })}</h1>
          <Button asChild variant="outline" size="lg" className="mt-8">
            <Link to="/services">
              <ArrowLeft />
              {t({ en: 'Back to services', am: 'ወደ አገልግሎቶች ተመለስ' })}
            </Link>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <section className="border-b border-border pt-28 pb-16 md:pt-36 md:pb-24">
          <div className="container-custom">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" />
              {c('service.back')}
            </Link>

            <div className="mt-8 grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h1 className="display-xl">{service.title}</h1>
                <p className="lede mt-6">{service.fullDesc}</p>
                <Button asChild size="lg" className="mt-8">
                  <Link to="/contact">
                    {c('ui.getStarted')}
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>

              <div className="self-start rounded-[2.5rem] border border-border bg-card p-8 lg:col-span-5">
                <h2 className="text-lg font-medium">
                  {c('service.included')}
                </h2>
                <ul className="mt-5 space-y-3.5">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-foreground">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <ProcessSection />

        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default ServiceDetail;

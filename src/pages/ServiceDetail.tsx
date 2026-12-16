import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { services, uiStrings } from '@/config/content';
import { CTASection } from '@/components/sections/CTASection';

const steps = [
  { title: { en: 'Discovery', am: 'ግኝት' }, desc: { en: 'Understanding your needs and goals', am: 'ፍላጎቶችዎን እና ግቦችዎን መረዳት' } },
  { title: { en: 'Strategy', am: 'ስትራቴጂ' }, desc: { en: 'Developing a customized plan', am: 'ብጁ እቅድ ማዘጋጀት' } },
  { title: { en: 'Implementation', am: 'ትግበራ' }, desc: { en: 'Building and deploying solutions', am: 'መፍትሄዎችን መገንባት እና ማሰማራት' } },
  { title: { en: 'Support', am: 'ድጋፍ' }, desc: { en: 'Ongoing maintenance and optimization', am: 'ቀጣይ ጥገና እና ማመቻቸት' } },
];

const ServiceDetail: React.FC = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const { t, language } = useLanguage();
  const service = services.find((s) => s.id === serviceId);

  if (!service) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container-custom pt-40 pb-32">
          <h1 className="display-lg">{t({ en: 'Service not found', am: 'አገልግሎት አልተገኘም' })}</h1>
          <Button asChild variant="outline" size="lg" className="mt-10">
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
        <section className="pt-28 pb-16 md:pt-40 md:pb-24">
          <div className="container-custom">
            <Link to="/services" className="link-underline inline-flex items-center gap-2 py-1 text-sm text-muted-foreground hover:text-foreground">
              <ArrowLeft className="size-4" />
              {t({ en: 'All services', am: 'ሁሉም አገልግሎቶች' })}
            </Link>

            <div className="mt-10 grid gap-12 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-6">
                <h1 className="display-xl !text-[2.5rem] md:!text-[4rem]">{t(service.title)}</h1>
                <p className="lede mt-8">{t(service.fullDesc)}</p>
                <Button asChild size="lg" className="mt-10">
                  <Link to="/contact">
                    {t(uiStrings.getStarted)}
                    <ArrowRight />
                  </Link>
                </Button>
              </div>

              <div className="md:col-span-5 md:col-start-8">
                <h2 className="font-sans text-sm text-muted-foreground">{t({ en: "What's included", am: 'የተካተተ' })}</h2>
                <ul className="rule-list mt-4 border-y border-border">
                  {service.features[language].map((feature) => (
                    <li key={feature} className="py-3.5">{feature}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding border-t border-border" aria-labelledby="process-heading">
          <div className="container-custom">
            <h2 id="process-heading" className="display-lg">{t({ en: 'How we work', am: 'እንዴት እንደምንሰራ' })}</h2>
            {/* A real sequence, so it is an ordered list. */}
            <ol className="mt-14 grid gap-10 md:mt-20 md:grid-cols-4 md:gap-8">
              {steps.map((step, i) => (
                <li key={step.title.en} className="border-t border-foreground pt-5">
                  <span className="text-sm tabular-nums text-muted-foreground">{i + 1}</span>
                  <h3 className="mt-3 font-sans text-lg font-medium">{t(step.title)}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{t(step.desc)}</p>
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

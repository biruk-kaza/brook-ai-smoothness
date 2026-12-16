import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { services, uiStrings } from '@/config/content';
import { useServicesContent, useServiceItems } from '@/hooks/useSiteContent';

/** A line drawing of what each service does. */
export const Glyph: React.FC<{ name: string }> = ({ name }) => {
  const d = /automat/i.test(name)
    ? 'M4 12h30c20 0 20 20 40 20h42M4 32h112M4 52h30c20 0 20-20 40-20'
    : /consult/i.test(name)
      ? 'M4 52h28V36h28V22h28V8h28M104 2l12 6-12 6'
      : /web/i.test(name)
        ? 'M8 6h104v52H8zM8 18h104M20 30h40M20 40h28M74 30h26v18H74z'
        : null;
  return d ? (
    <svg aria-hidden="true" viewBox="0 0 120 64" className="mb-4 h-16 w-[120px] text-primary transition-transform duration-200 group-hover:translate-x-2 motion-reduce:transition-none" fill="none" stroke="currentColor" strokeWidth="1.25">
      <path d={d} />
    </svg>
  ) : null;
};

export const ServicesSection: React.FC = () => {
  const { t, language } = useLanguage();
  const { data: pageContent } = useServicesContent();
  const { data: dynamicServices } = useServiceItems();

  const title = pageContent
    ? language === 'am' ? pageContent.title_am : pageContent.title_en
    : t(uiStrings.ourServices);
  const description = pageContent
    ? language === 'am' ? pageContent.description_am : pageContent.description_en
    : t({
        en: 'Three services, one team. Start with the one that matches the problem you have today.',
        am: 'ሶስት አገልግሎቶች፣ አንድ ቡድን። ዛሬ ካለዎት ችግር ጋር ከሚስማማው ይጀምሩ።',
      });

  const items = (dynamicServices ?? services.map((s) => ({
    id: s.id,
    title_en: s.title.en,
    title_am: s.title.am,
    short_desc_en: s.shortDesc.en,
    short_desc_am: s.shortDesc.am,
  })));

  return (
    <section className="section-padding" aria-labelledby="services-heading">
      <div className="container-custom">
        <div className="grid gap-6 md:grid-cols-12">
          <h2 id="services-heading" className="display-lg md:col-span-6">
            {title}
          </h2>
          <p className="lede md:col-span-5 md:col-start-8 md:self-end">{description}</p>
        </div>

        <ul className="rule-list mt-14 border-y border-border md:mt-20">
          {items.map((service) => (
            <li key={service.id}>
              <Link
                to={`/services/${service.id}`}
                className="group grid gap-3 py-8 md:grid-cols-12 md:items-baseline md:gap-8 md:py-10"
              >
                <div className="md:col-span-5">
                <Glyph name={service.title_en} />
                <h3 className="display-md">
                  <span className="link-underline group-hover:bg-[length:100%_1px]">
                    {language === 'am' ? service.title_am : service.title_en}
                  </span>
                </h3>
                </div>
                <p className="text-muted-foreground md:col-span-5">
                  {language === 'am' ? service.short_desc_am : service.short_desc_en}
                </p>
                <span className="flex items-center gap-2 text-sm md:col-span-2 md:justify-end">
                  {t(uiStrings.learnMore)}
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { services, uiStrings } from '@/config/content';
import { useServicesContent, useServiceItems } from '@/hooks/useSiteContent';

/** Consistent 1.5px stroke icons on a 48x48 grid, animated subtly on parent .group hover. */
export const ServiceIcon: React.FC<{ name: string }> = ({ name }) => {
  if (/automat/i.test(name)) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 48 48"
        width="48"
        height="48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-12 w-12 text-[var(--forest)] transition-colors duration-200 group-hover:text-[var(--forest-deep)]"
      >
        <path
          d="M6 12h9c6 0 6 12 12 12h15"
          className="transition-transform duration-200 ease-brook group-hover:translate-x-0.5"
        />
        <path d="M6 24h36" />
        <path
          d="M6 36h9c6 0 6-12 12-12"
          className="transition-transform duration-200 ease-brook group-hover:translate-x-0.5"
        />
        <circle cx="40" cy="24" r="2.25" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (/consult/i.test(name)) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 48 48"
        width="48"
        height="48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-12 w-12 text-[var(--forest)] transition-colors duration-200 group-hover:text-[var(--forest-deep)]"
      >
        <path
          d="M6 38h10V28h10V18h10V10h6"
          className="transition-transform duration-200 ease-brook group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
        <path
          d="M38 6l4 4-4 4"
          className="transition-transform duration-200 ease-brook group-hover:translate-x-1"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      width="48"
      height="48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-12 w-12 text-[var(--forest)] transition-colors duration-200 group-hover:text-[var(--forest-deep)]"
    >
      <rect x="6" y="8" width="36" height="32" rx="1.5" />
      <path d="M6 16h36" />
      <path
        d="M12 24h14M12 31h10"
        className="transition-transform duration-200 ease-brook group-hover:translate-x-0.5"
      />
      <rect
        x="29"
        y="22"
        width="8"
        height="11"
        rx="1"
        className="transition-transform duration-200 ease-brook group-hover:-translate-x-0.5"
      />
    </svg>
  );
};

export const Glyph = ServiceIcon;

export const ServicesSection: React.FC = () => {
  const { t, language } = useLanguage();
  const { data: pageContent } = useServicesContent();
  const { data: dynamicServices } = useServiceItems();

  const title = pageContent
    ? language === 'am'
      ? pageContent.title_am
      : pageContent.title_en
    : t(uiStrings.ourServices);
  const description = pageContent
    ? language === 'am'
      ? pageContent.description_am
      : pageContent.description_en
    : t({
        en: 'Three services, one team. Start with the one that matches the problem you have today.',
        am: 'ሶስት አገልግሎቶች፣ አንድ ቡድን። ዛሬ ካለዎት ችግር ጋር ከሚስማማው ይጀምሩ።',
      });

  const items =
    dynamicServices ??
    services.map((s) => ({
      id: s.id,
      title_en: s.title.en,
      title_am: s.title.am,
      short_desc_en: s.shortDesc.en,
      short_desc_am: s.shortDesc.am,
    }));

  return (
    <section className="section-padding border-t border-[var(--hairline)]" aria-labelledby="services-heading">
      <div className="container-custom">
        <div className="grid gap-6 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="eyebrow mb-3">{t({ en: 'Capabilities', am: 'አገልግሎቶች' })}</p>
            <h2 id="services-heading" className="display-lg">
              {title}
            </h2>
          </div>
          <p className="lede md:col-span-5 md:col-start-8 md:self-end">{description}</p>
        </div>

        <ul className="rule-list mt-14 border-y border-[var(--hairline)] md:mt-20">
          {items.map((service) => (
            <li key={service.id}>
              <Link
                to={`/services/${service.id}`}
                className="group -mx-4 grid items-center gap-4 px-4 py-8 transition-colors duration-200 hover:bg-[var(--paper-2)] md:grid-cols-12 md:gap-8 md:py-10"
              >
                <div className="flex items-center gap-5 md:col-span-5">
                  <ServiceIcon name={service.title_en} />
                  <h3 className="display-md">
                    <span className="link-underline py-0.5 group-hover:bg-[length:100%_1px]">
                      {language === 'am' ? service.title_am : service.title_en}
                    </span>
                  </h3>
                </div>

                <p className="text-[var(--ink-2)] md:col-span-5">
                  {language === 'am' ? service.short_desc_am : service.short_desc_en}
                </p>

                <span className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap text-[15px] font-medium text-[var(--ink)] md:col-span-2 md:justify-end">
                  <span>{t(uiStrings.learnMore)}</span>
                  <ArrowRight
                    className="size-4 shrink-0 transition-transform duration-200 ease-brook group-hover:translate-x-1"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

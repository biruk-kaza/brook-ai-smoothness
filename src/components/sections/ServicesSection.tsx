import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Workflow, Compass, Code2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { services, uiStrings } from '@/config/content';
import { useServicesContent, useServiceItems } from '@/hooks/useSiteContent';

export const Glyph: React.FC<{ name: string }> = ({ name }) => {
  if (/automat/i.test(name)) return <Workflow className="size-5 text-primary" />;
  if (/consult/i.test(name)) return <Compass className="size-5 text-primary" />;
  return <Code2 className="size-5 text-primary" />;
};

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
        en: 'Focused engineering capabilities built around measurable business outcomes.',
        am: 'በሚለካ የንግድ ውጤት ዙሪያ የተገነቡ የኢንጂነሪንግ አገልግሎቶች።',
      });

  const items =
    dynamicServices ??
    services.map((s) => ({
      id: s.id,
      title_en: s.title.en,
      title_am: s.title.am,
      short_desc_en: s.shortDesc.en,
      short_desc_am: s.shortDesc.am,
      features_en: s.features.en,
      features_am: s.features.am,
    }));

  return (
    <section className="section-padding" aria-labelledby="services-heading">
      <div className="container-custom">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 id="services-heading" className="display-lg">
              {title}
            </h2>
          </div>
          <p className="lede md:max-w-[44ch]">{description}</p>
        </div>

        <div className="mt-14 border-t border-border">
          {items.map((service) => (
            <Link key={service.id} to={`/services/${service.id}`} className="group grid gap-4 border-b border-border py-10 md:grid-cols-12 md:items-center">
              <h3 className="text-3xl font-light tracking-tight transition-transform group-hover:translate-x-2 md:col-span-5 md:text-4xl">
                {language === 'am' ? service.title_am : service.title_en}
              </h3>
              <div className="md:col-span-6">
                <p className="max-w-[52ch] text-muted-foreground">{language === 'am' ? service.short_desc_am : service.short_desc_en}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {((language === 'am' ? service.features_am : service.features_en) ?? []).slice(0, 3).map((f) => (
                    <li key={f} className="rounded-full border border-border px-3 py-1 text-xs">{f}</li>
                  ))}
                </ul>
              </div>
              <span className="grid size-12 place-items-center rounded-full border border-border transition-colors group-hover:border-transparent group-hover:bg-[hsl(var(--flow))] group-hover:text-[hsl(192_65%_11%)] md:justify-self-end">
                <ArrowUpRight className="size-5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

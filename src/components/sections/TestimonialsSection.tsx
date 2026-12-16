import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { uiStrings } from '@/config/content';
import { useTestimonials } from '@/hooks/useSiteContent';

interface Props {
  /** Hide the section heading when a page already provides its own. */
  showHeading?: boolean;
}

export const TestimonialsSection: React.FC<Props> = ({ showHeading = true }) => {
  const { t, language } = useLanguage();
  const { data: testimonials, isLoading, isError } = useTestimonials();

  const empty = !isLoading && (isError || !testimonials?.length);
  const steps = [
    [{ en: 'Listen', am: 'ማዳመጥ' }, { en: 'We learn how your team works and where time is lost.', am: 'ቡድንዎ እንዴት እንደሚሰራ እና ጊዜ የት እንደሚባክን እንረዳለን።' }],
    [{ en: 'Plan', am: 'ማቀድ' }, { en: 'We agree on the scope and what success looks like.', am: 'የሥራውን ወሰን እና ስኬት ምን እንደሆነ እንስማማለን።' }],
    [{ en: 'Build', am: 'መገንባት' }, { en: 'We build in small steps that you can try.', am: 'ሊሞክሩት በሚችሉት ትናንሽ ደረጃዎች እንገነባለን።' }],
    [{ en: 'Support', am: 'ድጋፍ' }, { en: 'We help your team use it and keep improving it.', am: 'ቡድንዎ እንዲጠቀምበት እንረዳለን፤ እያሻሻልነውም እንቀጥላለን።' }],
  ];

  return (
    <section className="section-padding border-t border-border" aria-labelledby={showHeading ? 'testimonials-heading' : undefined}>
      <div className="container-custom">
        {showHeading && (
          <h2 id="testimonials-heading" className="display-lg max-w-[18ch]">
            {empty ? t({ en: 'How we work', am: 'እንዴት እንደምንሰራ' }) : t(uiStrings.testimonials)}
          </h2>
        )}

        {isLoading ? (
          <p role="status" className="mt-12 text-muted-foreground">
            {t({ en: 'Loading…', am: 'በመጫን ላይ…' })}
          </p>
        ) : empty ? (
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([name, text], i) => (
              <li key={name.en} className="border-t-2 border-primary pt-4">
                <h3 className="display-md">{i + 1}. {t(name)}</h3>
                <p className="mt-3 text-muted-foreground">{t(text)}</p>
              </li>
            ))}
          </ol>
        ) : (
          <ul className={`rule-list ${showHeading ? 'mt-14 md:mt-20' : ''} border-y border-border`}>
            {testimonials.map((item) => (
              <li key={item.id} className="grid gap-6 py-10 md:grid-cols-12 md:gap-8 md:py-14">
                <blockquote className="md:col-span-8">
                  <p className="display-md max-w-[34ch] !leading-[1.25]">
                    “{language === 'en' ? item.content_en : item.content_am}”
                  </p>
                </blockquote>
                <figcaption className="text-sm md:col-span-3 md:col-start-10 md:self-end">
                  <div className="font-medium">{item.name}</div>
                  <div className="mt-1 text-muted-foreground">
                    {language === 'en' ? item.role_en : item.role_am}
                  </div>
                </figcaption>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

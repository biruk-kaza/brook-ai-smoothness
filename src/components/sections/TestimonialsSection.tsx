import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { uiStrings } from '@/config/content';
import { useTestimonials } from '@/hooks/useSiteContent';

interface Props {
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
    <section
      className="section-padding border-t border-[var(--hairline)]"
      aria-labelledby={showHeading ? 'testimonials-heading' : undefined}
    >
      <div className="container-custom">
        {showHeading && (
          <div className="mb-14 md:mb-20">
            <p className="eyebrow mb-3">
              {empty
                ? t({ en: 'Process', am: 'አሰራር' })
                : t({ en: 'Client words', am: 'የደንበኞች አስተያየት' })}
            </p>
            <h2 id="testimonials-heading" className="display-lg max-w-[18ch]">
              {empty ? t({ en: 'How we work', am: 'እንዴት እንደምንሰራ' }) : t(uiStrings.testimonials)}
            </h2>
          </div>
        )}

        {isLoading ? (
          <div className="rule-list border-y border-[var(--hairline)]">
            {[0, 1].map((n) => (
              <div key={n} className="grid gap-6 py-12 md:grid-cols-12 md:gap-8">
                <div className="space-y-3 md:col-span-8">
                  <div className="h-7 w-11/12 animate-pulse bg-[var(--paper-2)]" />
                  <div className="h-7 w-3/4 animate-pulse bg-[var(--paper-2)]" />
                </div>
                <div className="space-y-2 md:col-span-3 md:col-start-10 md:self-end">
                  <div className="h-4 w-32 animate-pulse bg-[var(--paper-2)]" />
                  <div className="h-4 w-24 animate-pulse bg-[var(--paper-2)]" />
                </div>
              </div>
            ))}
          </div>
        ) : empty ? (
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([name, text], i) => (
              <li key={name.en} className="border-t-2 border-[var(--forest)] pt-5">
                <span className="font-sans text-[13px] tabular-nums text-[var(--ink-3)]">0{i + 1}</span>
                <h3 className="display-md mt-2">{t(name)}</h3>
                <p className="mt-3 text-[var(--ink-2)]">{t(text)}</p>
              </li>
            ))}
          </ol>
        ) : (
          <ul className="rule-list border-y border-[var(--hairline)]">
            {testimonials.map((item, idx) => (
              <li
                key={item.id}
                className="reveal-item grid gap-6 py-12 md:grid-cols-12 md:gap-8 md:py-16"
                style={{ animationDelay: `${Math.min(idx, 5) * 70}ms` }}
              >
                <blockquote className="md:col-span-8">
                  <p className="font-serif text-[clamp(1.75rem,1.45rem+1.4vw,3.125rem)] leading-[1.2] text-[var(--ink)] [text-wrap:balance] max-w-[30ch]">
                    “{language === 'en' ? item.content_en : item.content_am}”
                  </p>
                </blockquote>
                <figcaption className="text-[15px] md:col-span-3 md:col-start-10 md:self-end">
                  <div className="font-medium text-[var(--ink)]">{item.name}</div>
                  <div className="mt-1 text-[var(--ink-2)]">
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

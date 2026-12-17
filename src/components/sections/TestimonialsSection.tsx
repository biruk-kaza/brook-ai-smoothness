import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { uiStrings } from '@/config/content';
import { useTestimonials } from '@/hooks/useSiteContent';

interface Props {
  showHeading?: boolean;
  hideWhenEmpty?: boolean;
}

export const TestimonialsSection: React.FC<Props> = ({ showHeading = true, hideWhenEmpty = false }) => {
  const { t, language } = useLanguage();
  const { data: testimonials, isLoading } = useTestimonials();


  const hasTestimonials = !isLoading && testimonials && testimonials.length > 0;

  if (hideWhenEmpty && !hasTestimonials) return null;

  return (
    <section
      className="section-padding"
      aria-labelledby={showHeading ? 'testimonials-heading' : undefined}
    >
      <div className="container-custom">
        {showHeading && (
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 id="testimonials-heading" className="display-lg">
                {t(uiStrings.testimonials)}
              </h2>
            </div>
          </div>
        )}

        {isLoading ? (
          <div className={`${showHeading ? 'mt-12' : ''} grid gap-6 md:grid-cols-2`}>
            {[0, 1].map((n) => (
              <div key={n} className="studio-card h-44 animate-pulse p-6">
                <div className="h-4 w-3/4 rounded bg-secondary" />
                <div className="mt-3 h-4 w-1/2 rounded bg-secondary" />
                <div className="mt-10 flex items-center gap-3">
                  <div className="size-9 rounded-full bg-secondary" />
                  <div className="space-y-1.5">
                    <div className="h-3 w-24 rounded bg-secondary" />
                    <div className="h-2.5 w-32 rounded bg-secondary" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : hasTestimonials ? (
          <div className={`${showHeading ? 'mt-12' : ''} divide-y divide-border border-y border-border`}>
            {testimonials.map((item) => {
              const quote = language === 'en' ? item.content_en : item.content_am;
              const role = language === 'en' ? item.role_en : item.role_am;
              const initials = item.name
                .split(' ')
                .map((w) => w[0])
                .slice(0, 2)
                .join('')
                .toUpperCase();

              return (
                <figure key={item.id} className="py-10">
                  <blockquote className="max-w-[40ch] text-2xl font-light leading-snug md:text-3xl text-foreground">
                    “{quote}”
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <div
                      aria-hidden="true"
                      className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary"
                    >
                      {initials}
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium text-foreground">{item.name}</div>
                      <div className="truncate text-xs text-muted-foreground">{role}</div>
                    </div>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        ) : (
          <p className="lede mt-8">{t({ en: 'Client stories are coming soon.', am: 'የደንበኞች ታሪክ በቅርቡ ይቀርባል።' })}</p>
        )}
      </div>
    </section>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { uiStrings } from '@/config/content';
import { usePricingPlans } from '@/hooks/useSiteContent';

interface Props {
  showHeading?: boolean;
}

function formatPrice(raw: string): string {
  if (!raw || /custom/i.test(raw)) return raw;
  const digits = raw.replace(/,/g, '').trim();
  const num = Number(digits);
  return Number.isFinite(num) && digits !== '' ? num.toLocaleString('en-US') : raw;
}

export const PricingSection: React.FC<Props> = ({ showHeading = true }) => {
  const { t, language } = useLanguage();
  const { data: pricingPlans, isLoading, isError } = usePricingPlans();

  return (
    <section
      className="section-padding border-t border-[var(--hairline)]"
      aria-labelledby={showHeading ? 'pricing-heading' : undefined}
    >
      <div className="container-custom">
        {showHeading && (
          <div className="grid gap-6 md:grid-cols-12">
            <div className="md:col-span-6">
              <p className="eyebrow mb-3">{t({ en: 'Pricing', am: 'የዋጋ ዝርዝር' })}</p>
              <h2 id="pricing-heading" className="display-lg">
                {t(uiStrings.pricingPlans)}
              </h2>
            </div>
            <p className="lede md:col-span-5 md:col-start-8 md:self-end">
              {t({
                en: 'Monthly plans priced in Ethiopian birr. Larger organisations get a quote.',
                am: 'በኢትዮጵያ ብር የተተመኑ ወርሃዊ ዕቅዶች። ለትላልቅ ድርጅቶች ዋጋ በጥያቄ ይሰጣል።',
              })}
            </p>
          </div>
        )}

        {isLoading ? (
          <div className={`${showHeading ? 'mt-14 md:mt-20' : ''} grid border-y border-[var(--hairline)] lg:grid-cols-3 lg:divide-x lg:divide-[var(--hairline)]`}>
            {[0, 1, 2].map((n) => (
              <div key={n} className="space-y-6 py-10 lg:px-8">
                <div className="h-7 w-40 animate-pulse bg-[var(--paper-2)]" />
                <div className="h-12 w-48 animate-pulse bg-[var(--paper-2)]" />
                <div className="h-10 w-36 animate-pulse bg-[var(--paper-2)]" />
                <div className="space-y-3 pt-4">
                  <div className="h-4 w-full animate-pulse bg-[var(--paper-2)]" />
                  <div className="h-4 w-5/6 animate-pulse bg-[var(--paper-2)]" />
                  <div className="h-4 w-4/5 animate-pulse bg-[var(--paper-2)]" />
                </div>
              </div>
            ))}
          </div>
        ) : isError || !pricingPlans?.length ? (
          <p className="mt-12 text-[var(--ink-2)]">
            {t({ en: 'Pricing is unavailable right now. Contact us for a quote.', am: 'ዋጋ አሁን አይገኝም። ዋጋ ለማግኘት ያግኙን።' })}
          </p>
        ) : (
          <div
            className={`${showHeading ? 'mt-14 md:mt-20' : ''} grid border-y border-[var(--hairline)] lg:grid-cols-3 lg:divide-x lg:divide-[var(--hairline)]`}
          >
            {pricingPlans.map((plan) => {
              const features = language === 'en' ? plan.features_en : plan.features_am;
              const name = language === 'en' ? plan.name_en : plan.name_am;
              const description = language === 'en' ? plan.description_en : plan.description_am;
              const period = language === 'en' ? plan.period_en : plan.period_am;
              const isCustom = /custom/i.test(plan.price);

              return (
                <article
                  key={plan.id}
                  className="flex min-w-0 flex-col border-t border-[var(--hairline)] py-10 first:border-t-0 lg:border-t-0 lg:px-8 lg:first:pl-0 lg:last:pr-0"
                >
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="display-md text-[var(--ink)]">{name}</h3>
                      {plan.highlighted && (
                        <span className="whitespace-nowrap text-[13px] font-medium text-[var(--forest)]">
                          {t(uiStrings.mostPopular)}
                        </span>
                      )}
                    </div>
                    <p className="mt-3 min-h-[3.25rem] text-[15px] leading-[1.65] text-[var(--ink-2)]">
                      {description}
                    </p>

                    <p className="mt-8 flex items-baseline gap-2 border-b border-[var(--hairline)] pb-6">
                      {isCustom ? (
                        <span className="font-serif text-4xl text-[var(--ink)]">
                          {t({ en: 'Custom', am: 'ብጁ' })}
                        </span>
                      ) : (
                        <>
                          <span className="font-serif text-4xl tabular-nums text-[var(--ink)]">
                            {formatPrice(plan.price)}
                          </span>
                          <span className="whitespace-nowrap text-sm text-[var(--ink-2)]">
                            <span lang="en">{plan.currency}</span> {period}
                          </span>
                        </>
                      )}
                    </p>

                    <ul className="mt-6 space-y-3.5">
                      {features?.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3 text-[15px] leading-[1.6] text-[var(--ink)]">
                          <Check className="mt-1 size-4 shrink-0 text-[var(--forest)]" strokeWidth={1.75} aria-hidden="true" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto pt-10">
                    <Button
                      asChild
                      variant={plan.highlighted ? 'default' : 'outline'}
                      className="w-full"
                    >
                      <Link to="/contact">{t(uiStrings.choosePackage)}</Link>
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

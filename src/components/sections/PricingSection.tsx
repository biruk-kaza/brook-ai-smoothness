import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCopy } from '@/hooks/useSiteCopy';
import { usePricingPlans } from '@/hooks/useSiteContent';

interface Props {
  showHeading?: boolean;
}

function parsePriceValue(raw: string): number {
  if (!raw || /custom/i.test(raw)) return Number.POSITIVE_INFINITY;
  const num = Number(raw.replace(/[^0-9.]/g, ''));
  return Number.isFinite(num) && num > 0 ? num : Number.POSITIVE_INFINITY;
}

function formatPriceDisplay(raw: string): string {
  if (!raw || /custom/i.test(raw)) return raw;
  const num = Number(raw.replace(/,/g, ''));
  return Number.isFinite(num) ? num.toLocaleString('en-US') : raw;
}

export const PricingSection: React.FC<Props> = ({ showHeading = true }) => {
  const { t, language } = useLanguage();
  const { c } = useCopy();
  const { data: pricingPlans, isLoading, isError } = usePricingPlans();

  const sortedPlans = useMemo(() => {
    if (!pricingPlans) return [];
    // The admin's "Sort order" wins; plans with the same order fall back to cheapest first.
    return [...pricingPlans].sort(
      (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0) || parsePriceValue(a.price) - parsePriceValue(b.price),
    );
  }, [pricingPlans]);

  // On the home page an empty list would read like an error, so the whole block stays out until plans exist.
  if (showHeading && !isLoading && !sortedPlans.length) return null;

  return (
    <section
      className="section-padding"
      aria-labelledby={showHeading ? 'pricing-heading' : undefined}
    >
      <div className="container-custom">
        {showHeading && (
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 id="pricing-heading" className="display-lg">
                {c('ui.pricingPlans')}
              </h2>
            </div>
            <p className="lede md:max-w-[44ch]">
              {c('pricing.blurb')}
            </p>
          </div>
        )}

        {isLoading ? (
          <div className={`${showHeading ? 'mt-12' : ''} grid gap-6 md:grid-cols-3`}>
            {[0, 1, 2].map((n) => (
              <div key={n} className="studio-card h-96 animate-pulse p-6" />
            ))}
          </div>
        ) : isError || !sortedPlans.length ? (
          <p className="mt-12 text-muted-foreground">
            {t({ en: 'Pricing is unavailable right now. Contact us for a quote.', am: 'ዋጋ አሁን አይገኝም። ዋጋ ለማግኘት ያግኙን።' })}
          </p>
        ) : (
          <div className={`${showHeading ? 'mt-12' : ''} grid gap-6 md:grid-cols-3`}>
            {sortedPlans.map((plan) => {
              const features = language === 'en' ? plan.features_en : plan.features_am;
              const name = language === 'en' ? plan.name_en : plan.name_am;
              const description = language === 'en' ? plan.description_en : plan.description_am;
              const period = language === 'en' ? plan.period_en : plan.period_am;
              const isCustom = /custom/i.test(plan.price);

              return (
                <article
                  key={plan.id}
                  className={`studio-card relative flex flex-col justify-between p-8 ${
                    plan.highlighted
                      ? 'panel'
                      : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="display-md text-foreground">{name}</h3>
                      {plan.highlighted && (
                        <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                          {c('ui.mostPopular')}
                        </span>
                      )}
                    </div>

                    <p className="mt-2 min-h-[2.75rem] text-sm text-muted-foreground">{description}</p>

                    <div className="mt-6 flex items-baseline gap-1.5 border-b border-border pb-6">
                      {isCustom ? (
                        <span className="text-5xl font-light tracking-tight text-foreground">
                          {t({ en: 'Custom', am: 'ብጁ' })}
                        </span>
                      ) : (
                        <>
                          <span className="text-5xl font-light tracking-tight tabular-nums text-foreground">
                            {formatPriceDisplay(plan.price)}
                          </span>
                          <span className="text-xs font-medium text-muted-foreground">
                            {plan.currency} {period}
                          </span>
                        </>
                      )}
                    </div>

                    <ul className="mt-6 space-y-3">
                      {features?.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-foreground/90">
                          <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button
                    asChild
                    variant={plan.highlighted ? 'default' : 'outline'}
                    className="mt-8 w-full"
                  >
                    <Link to="/contact">{c('ui.choosePackage')}</Link>
                  </Button>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

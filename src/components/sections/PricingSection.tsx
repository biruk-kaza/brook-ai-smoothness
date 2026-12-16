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

export const PricingSection: React.FC<Props> = ({ showHeading = true }) => {
  const { t, language } = useLanguage();
  const { data: pricingPlans, isLoading, isError } = usePricingPlans();

  return (
    <section className="section-padding border-t border-border" aria-labelledby={showHeading ? 'pricing-heading' : undefined}>
      <div className="container-custom">
        {showHeading && (
          <div className="grid gap-6 md:grid-cols-12">
            <h2 id="pricing-heading" className="display-lg md:col-span-6">
              {t(uiStrings.pricingPlans)}
            </h2>
            <p className="lede md:col-span-5 md:col-start-8 md:self-end">
              {t({
                en: 'Monthly plans priced in Ethiopian birr. Larger organisations get a quote.',
                am: 'በኢትዮጵያ ብር የተተመኑ ወርሃዊ ዕቅዶች። ለትላልቅ ድርጅቶች ዋጋ በጥያቄ ይሰጣል።',
              })}
            </p>
          </div>
        )}

        {isLoading ? (
          <p role="status" className="mt-12 text-muted-foreground">
            {t({ en: 'Loading…', am: 'በመጫን ላይ…' })}
          </p>
        ) : isError || !pricingPlans?.length ? (
          <p className="mt-12 text-muted-foreground">
            {t({ en: 'Pricing is unavailable right now. Contact us for a quote.', am: 'ዋጋ አሁን አይገኝም። ዋጋ ለማግኘት ያግኙን።' })}
          </p>
        ) : (
          <div className={`${showHeading ? 'mt-14 md:mt-20' : ''} grid border-y border-border md:grid-cols-3 md:divide-x md:divide-border`}>
            {pricingPlans.map((plan) => {
              const features = language === 'en' ? plan.features_en : plan.features_am;
              const name = language === 'en' ? plan.name_en : plan.name_am;
              const description = language === 'en' ? plan.description_en : plan.description_am;
              const period = language === 'en' ? plan.period_en : plan.period_am;

              return (
                <article
                  key={plan.id}
                  className="flex flex-col border-t border-border py-10 first:border-t-0 md:border-t-0 md:px-8 md:first:pl-0 md:last:pr-0"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="display-md">{name}</h3>
                    {plan.highlighted && (
                      <span className="text-sm text-primary">{t(uiStrings.mostPopular)}</span>
                    )}
                  </div>
                  <p className="mt-3 min-h-[3.25rem] text-sm text-muted-foreground">{description}</p>

                  <p className="mt-8 flex items-baseline gap-2">
                    {plan.price === 'Custom' ? (
                      <span className="font-serif text-4xl">{t({ en: 'Custom', am: 'ብጁ' })}</span>
                    ) : (
                      <>
                        <span className="font-serif text-4xl tabular-nums">{plan.price}</span>
                        <span className="text-sm text-muted-foreground">
                          {plan.currency} {period}
                        </span>
                      </>
                    )}
                  </p>

                  <ul className="mt-8 flex-grow space-y-3">
                    {features?.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button asChild variant={plan.highlighted ? 'default' : 'outline'} className="mt-10 w-full">
                    <Link to="/contact">{t(uiStrings.choosePackage)}</Link>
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

import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { contactInfo } from '@/config/content';
import { useContactInfo } from '@/hooks/useSiteContent';

export const CTASection: React.FC = () => {
  const { t } = useLanguage();
  const { data: dynamicContactInfo } = useContactInfo();

  const info = dynamicContactInfo
    ? { email: dynamicContactInfo.email, phone: dynamicContactInfo.phone }
    : { email: contactInfo.email, phone: contactInfo.phone };

  return (
    <section className="section-padding" aria-labelledby="cta-heading">
      <div className="container-custom">
        <div className="relative overflow-hidden py-12 md:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[repeating-radial-gradient(circle_at_90%_50%,transparent_0_79px,hsl(var(--flow)/0.18)_80px_81px)] [mask-image:radial-gradient(circle_at_90%_50%,black,transparent_60%)]" />
          <div className="relative">
            <div>
              <h2 id="cta-heading" className="display-xl max-w-[16ch]">
                {t({
                  en: 'Ready to automate the busywork?',
                  am: 'ተደጋጋሚ ሥራዎችን ለማሳለጥ ዝግጁ ነዎት?',
                })}
              </h2>
              <p className="lede mt-6">
                {t({
                  en: 'Send a brief outline of your workflow or software goal. We respond within one working day with clear next steps.',
                  am: 'የስራ ፍሰትዎን ወይም የሶፍትዌር ፍላጎትዎን በአጭሩ ይላኩልን። በአንድ የስራ ቀን ውስጥ ግልጽ መልስ እንሰጣለን።',
                })}
              </p>
            </div>

            <div className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link to="/contact">
                  {t({ en: 'Start a project', am: 'ፕሮጀክት ይጀምሩ' })}
                </Link>
              </Button>
              <div className="flex flex-col gap-1 text-sm text-muted-foreground">
                <a href={`mailto:${info.email}`} className="link-underline hover:text-foreground">
                  {info.email}
                </a>
                <a href={`tel:${info.phone.replace(/\s/g, '')}`} className="link-underline hover:text-foreground">
                  {info.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

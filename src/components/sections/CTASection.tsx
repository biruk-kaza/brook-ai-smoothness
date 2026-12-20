import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { contactInfo } from '@/config/content';
import { useContactInfo } from '@/hooks/useSiteContent';
import { useCopy } from '@/hooks/useSiteCopy';

export const CTASection: React.FC = () => {
  const { c } = useCopy();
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
            <h2 id="cta-heading" className="display-xl max-w-[16ch]">{c('cta.heading')}</h2>
            <p className="lede mt-6">{c('cta.body')}</p>

            <div className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link to="/contact">{c('cta.button')}</Link>
              </Button>
              <div className="flex flex-col gap-1 text-sm text-muted-foreground">
                <a href={`mailto:${info.email}`} className="link-underline hover:text-foreground">{info.email}</a>
                <a href={`tel:${info.phone.replace(/\s/g, '')}`} className="link-underline hover:text-foreground">{info.phone}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

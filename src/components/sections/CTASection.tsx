import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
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
    <section className="section-padding border-t border-[var(--hairline)]" aria-labelledby="cta-heading">
      <div className="container-custom grid gap-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <h2 id="cta-heading" className="display-lg">
            {t({
              en: 'Tell us what you want to automate or build.',
              am: 'ምን ማሳለጥ ወይም መገንባት እንደሚፈልጉ ይንገሩን።',
            })}
          </h2>
          <p className="lede mt-6">
            {t({
              en: 'Send a short description of the problem. We reply with questions or a proposal, usually within a working day.',
              am: 'ችግርዎን በአጭሩ ይግለጹልን። በጥያቄ ወይም በሃሳብ እንመልስልዎታለን።',
            })}
          </p>
        </div>

        <div className="md:col-span-4 md:col-start-9">
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link to="/contact">
              {t({ en: 'Contact us', am: 'ያግኙን' })}
              <ArrowRight />
            </Link>
          </Button>
          <div className="mt-6 flex flex-col gap-0.5 text-[15px] text-[var(--ink-2)]">
            <a
              href={`mailto:${info.email}`}
              lang="en"
              className="inline-flex min-h-11 w-fit items-center hover:text-[var(--ink)]"
            >
              <span className="link-underline py-1">{info.email}</span>
            </a>
            <a
              href={`tel:${info.phone.replace(/\s/g, '')}`}
              lang="en"
              className="inline-flex min-h-11 w-fit items-center tabular-nums hover:text-[var(--ink)]"
            >
              <span className="link-underline py-1">{info.phone}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

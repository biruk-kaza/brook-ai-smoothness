import React, { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { siteConfig, navigation, contactInfo, services } from '@/config/content';
import { useContactInfo } from '@/hooks/useSiteContent';
import { Button } from '@/components/ui/button';
import { BrookLines } from '@/components/BrookLines';
import { BrookLogoMark, LanguageSegmentedControl } from '@/components/Navbar';

const footerLinkClass =
  'link-underline min-h-11 py-2 text-[15px] text-[rgba(245,245,240,0.78)] hover:text-[var(--paper)]';

export const Footer = forwardRef<HTMLElement>((_, ref) => {
  const { t } = useLanguage();
  const { data: dynamicContactInfo } = useContactInfo();

  const info = dynamicContactInfo
    ? {
        location: { en: dynamicContactInfo.location_en, am: dynamicContactInfo.location_am },
        email: dynamicContactInfo.email,
        phone: dynamicContactInfo.phone,
      }
    : { location: contactInfo.location, email: contactInfo.email, phone: contactInfo.phone };

  return (
    <footer
      ref={ref}
      data-surface="forest"
      className="relative overflow-hidden bg-[var(--forest-deep)] text-[var(--paper)]"
    >
      {/* Top Invitation Band with Footer BrookLines */}
      <div className="relative border-b border-[var(--hairline)]">
        <BrookLines variant="footer" className="absolute inset-0 h-full w-full" />
        <div className="container-custom relative flex flex-col justify-between gap-8 py-16 md:flex-row md:items-end md:py-24">
          <div className="max-w-2xl">
            <p className="mb-3 text-[13px] font-medium text-[var(--moss)]">
              {t({ en: 'Addis Ababa, Ethiopia', am: 'አዲስ አበባ፣ ኢትዮጵያ' })}
            </p>
            <h2 className="display-lg text-[var(--paper)]">
              {t({
                en: 'Intelligent systems, built in Addis Ababa.',
                am: 'ብልህ ሥርዓቶች፣ በአዲስ አበባ የተገነቡ።',
              })}
            </h2>
          </div>
          <Button asChild variant="inverted" size="lg" className="self-start md:self-auto">
            <Link to="/contact">
              {t({ en: 'Contact us', am: 'ያግኙን' })}
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="container-custom grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:py-16">
        <div className="lg:col-span-4">
          <Link to="/" className="inline-flex min-h-11 items-center gap-3" aria-label={`${siteConfig.name} home`}>
            <BrookLogoMark inverted />
            <span lang="en" className="whitespace-nowrap text-[15px] font-semibold tracking-tight text-[var(--paper)]">
              {siteConfig.name}
            </span>
          </Link>
          <p className="mt-4 max-w-[34ch] text-[15px] leading-[1.7] text-[rgba(245,245,240,0.78)]">
            {t({
              en: 'AI automation, consulting and web development for Ethiopian businesses.',
              am: 'ለኢትዮጵያ ንግዶች የAI አውቶሜሽን፣ አማካሪነት እና የድር ልማት።',
            })}
          </p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2 lg:col-start-6">
          <h3 className="font-sans text-[13px] font-medium text-[var(--moss)]">
            {t({ en: 'Company', am: 'ድርጅት' })}
          </h3>
          <ul className="mt-3 space-y-0.5">
            {navigation.links
              .filter((l) => l.href !== '/')
              .map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className={footerLinkClass}>
                    {t(link.label)}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>

        <div className="lg:col-span-2">
          <h3 className="font-sans text-[13px] font-medium text-[var(--moss)]">
            {t({ en: 'Services', am: 'አገልግሎቶች' })}
          </h3>
          <ul className="mt-3 space-y-0.5">
            {services.map((service) => (
              <li key={service.id}>
                <Link to={`/services/${service.id}`} className={footerLinkClass}>
                  {t(service.title)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="font-sans text-[13px] font-medium text-[var(--moss)]">
            {t({ en: 'Contact', am: 'ያግኙን' })}
          </h3>
          <ul className="mt-3 space-y-0.5 text-[15px]">
            <li>
              <a href={`mailto:${info.email}`} lang="en" className={`${footerLinkClass} break-normal`}>
                {info.email}
              </a>
            </li>
            <li>
              <a href={`tel:${info.phone.replace(/\s/g, '')}`} lang="en" className={`${footerLinkClass} tabular-nums`}>
                {info.phone}
              </a>
            </li>
            <li className="py-2 text-[rgba(245,245,240,0.72)]">{t(info.location)}</li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar with Language Switch (padded right to stay clear of 52px floating launcher) */}
      <div className="border-t border-[var(--hairline)]">
        <div className="container-custom flex flex-col gap-4 py-6 pr-20 text-sm text-[rgba(245,245,240,0.72)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} <span lang="en">BROOK AI</span>.{' '}
            {t({ en: 'All rights reserved.', am: 'መብቱ በሕግ የተጠበቀ ነው።' })}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy" className={footerLinkClass}>
              {t({ en: 'Privacy policy', am: 'የግላዊነት ፖሊሲ' })}
            </Link>
            <LanguageSegmentedControl inverted />
          </div>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';

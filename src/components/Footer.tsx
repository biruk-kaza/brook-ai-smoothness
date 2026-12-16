import React, { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { siteConfig, navigation, contactInfo, services } from '@/config/content';
import { useContactInfo } from '@/hooks/useSiteContent';

const linkClass = 'link-underline text-sm text-muted-foreground hover:text-foreground';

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
    <footer ref={ref} className="bg-[#101713] text-[#F5F5F0] [--foreground:60_20%_95%] [--muted-foreground:136_10%_69%] [--border:150_14%_20%]">
      <div className="container-custom pt-14 md:pt-20">
        <p className="display-lg max-w-[18ch]">{t({ en: 'Intelligent systems, built in Addis Ababa.', am: 'ብልህ ሥርዓቶች፣ በአዲስ አበባ የተገነቡ።' })}</p>
      </div>
      <div className="container-custom grid gap-12 py-14 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <Link to="/" className="inline-flex items-center gap-2.5" aria-label={`${siteConfig.name} home`}>
            <img src="/brook-logo.png" alt="" width={28} height={28} className="h-7 w-7 rounded-sm object-cover" />
            <span className="text-[0.95rem] font-semibold tracking-tight">{siteConfig.name}</span>
          </Link>
          <p className="mt-5 max-w-[34ch] text-sm text-muted-foreground">
            {t({
              en: 'AI automation, consulting and web development. Addis Ababa, Ethiopia.',
              am: 'AI አውቶሜሽን፣ አማካሪነት እና የድር ልማት። አዲስ አበባ፣ ኢትዮጵያ።',
            })}
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-2">
          <h2 className="font-sans text-sm font-medium">{t({ en: 'Company', am: 'ድርጅት' })}</h2>
          <ul className="mt-4 space-y-2.5">
            {navigation.links
              .filter((l) => l.href !== '/')
              .map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className={linkClass}>
                    {t(link.label)}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>

        <div className="md:col-span-2">
          <h2 className="font-sans text-sm font-medium">{t({ en: 'Services', am: 'አገልግሎቶች' })}</h2>
          <ul className="mt-4 space-y-2.5">
            {services.map((service) => (
              <li key={service.id}>
                <Link to={`/services/${service.id}`} className={linkClass}>
                  {t(service.title)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="font-sans text-sm font-medium">{t({ en: 'Contact', am: 'ያግኙን' })}</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a href={`mailto:${info.email}`} className={`${linkClass} break-all`}>
                {info.email}
              </a>
            </li>
            <li>
              <a href={`tel:${info.phone.replace(/\s/g, '')}`} className={linkClass}>
                {info.phone}
              </a>
            </li>
            <li className="text-muted-foreground">{t(info.location)}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-custom flex flex-col gap-2 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {t({ en: 'BROOK AI. All rights reserved.', am: 'ብሩክ AI። መብቱ በሕግ የተጠበቀ ነው።' })}
          </p>
          <Link to="/privacy" className={linkClass}>
            {t({ en: 'Privacy policy', am: 'የግላዊነት ፖሊሲ' })}
          </Link>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';

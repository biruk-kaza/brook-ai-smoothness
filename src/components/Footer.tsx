import React, { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { siteConfig, navigation, contactInfo, services } from '@/config/content';
import { useContactInfo } from '@/hooks/useSiteContent';
import { BrandMark } from '@/components/BrandMark';

const linkClass = 'text-sm text-white/60 transition-colors hover:text-white';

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
    <footer ref={ref} className="overflow-hidden rounded-t-[2.5rem] bg-[hsl(192_55%_9%)] text-white">
      <div className="container-custom py-16 md:py-20">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-12 md:flex-row md:items-end">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5" aria-label={`${siteConfig.name} home`}>
              <BrandMark size={28} />
              <span className="text-[15px] font-semibold tracking-tight text-white">{siteConfig.name}</span>
            </Link>
            <p className="mt-4 max-w-[38ch] text-xl font-medium tracking-tight text-white md:text-2xl">
              {t({ en: 'Intelligent systems, engineered in Addis Ababa.', am: 'ብልህ ሥርዓቶች፣ በአዲስ አበባ የተገነቡ።' })}
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-full bg-[hsl(var(--flow))] px-6 text-sm font-medium text-[hsl(192_65%_11%)] transition-opacity hover:opacity-90 md:self-auto"
          >
            {t({ en: 'Start a conversation', am: 'ውይይት ይጀምሩ' })}
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <div className="grid gap-10 py-12 sm:grid-cols-2 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="max-w-[32ch] text-sm leading-relaxed text-white/60">
              {t({
                en: 'AI automation, strategic consulting, and modern web applications built for reliability and clarity.',
                am: 'ለአስተማማኝነት እና ግልጽነት የተገነቡ AI አውቶሜሽን፣ ስትራቴጂካዊ አማካሪነት እና ዘመናዊ የድር መተግበሪያዎች።',
              })}
            </p>
            <p className="mt-4 text-xs text-white/60">{t(info.location)}</p>
          </div>

          <nav aria-label="Footer" className="md:col-span-2 md:col-start-6">
            <h2 className="text-xs font-semibold text-white/70">
              {t({ en: 'Company', am: 'ድርጅት' })}
            </h2>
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
            <h2 className="text-xs font-semibold text-white/70">
              {t({ en: 'Services', am: 'አገልግሎቶች' })}
            </h2>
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
            <h2 className="text-xs font-semibold text-white/70">
              {t({ en: 'Direct Contact', am: 'ቀጥታ ግንኙነት' })}
            </h2>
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
              <li>
                <a
                  href="https://wa.me/251949977197"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-white/60 transition-colors hover:text-white"
                >
                  WhatsApp <ArrowUpRight className="size-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {t({ en: 'BROOK AI. All rights reserved.', am: 'ብሩክ AI። መብቱ በሕግ የተጠበቀ ነው።' })}
          </p>
          <Link to="/privacy" className="transition-colors hover:text-white">
            {t({ en: 'Privacy policy', am: 'የግላዊነት ፖሊሲ' })}
          </Link>
        </div>
      </div>
      <p aria-hidden="true" lang="am" className="-mb-[0.3em] select-none whitespace-nowrap text-center text-[21vw] font-semibold leading-none text-white/[0.06]">ብሩክ AI</p>
    </footer>
  );
});

Footer.displayName = 'Footer';

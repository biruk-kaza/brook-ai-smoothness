import React, { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { siteConfig, navigation, contactInfo } from '@/config/content';
import { useContactInfo, useServiceItems } from '@/hooks/useSiteContent';
import { useCopy, whatsappLink } from '@/hooks/useSiteCopy';
import { BrandMark } from '@/components/BrandMark';

const linkClass = 'text-sm text-ink-foreground/60 transition-colors hover:text-ink-foreground';

export const Footer = forwardRef<HTMLElement>((_, ref) => {
  const { t, language } = useLanguage();
  const { c, plain } = useCopy();
  const { data: dynamicContactInfo } = useContactInfo();
  const { data: serviceItems } = useServiceItems();

  const info = dynamicContactInfo
    ? {
        location: { en: dynamicContactInfo.location_en, am: dynamicContactInfo.location_am },
        email: dynamicContactInfo.email,
        phone: dynamicContactInfo.phone,
      }
    : { location: contactInfo.location, email: contactInfo.email, phone: contactInfo.phone };

  const whatsapp = plain('site.whatsapp');

  return (
    <footer ref={ref} className="overflow-hidden rounded-t-[2.5rem] bg-ink text-ink-foreground">
      <div className="container-custom py-16 md:py-20">
        <div className="flex flex-col justify-between gap-8 border-b border-ink-foreground/10 pb-12 md:flex-row md:items-end">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5" aria-label={`${siteConfig.name} home`}>
              <BrandMark size={28} />
              <span className="text-[15px] font-semibold tracking-tight">{siteConfig.name}</span>
            </Link>
            <p className="mt-4 max-w-[38ch] text-xl font-medium tracking-tight md:text-2xl">{c('footer.tagline')}</p>
          </div>
          <Link
            to="/contact"
            className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-full bg-flow-ink px-6 text-sm font-medium text-ink transition-opacity hover:opacity-90 md:self-auto"
          >
            {c('footer.cta')}
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <div className="grid gap-10 py-12 sm:grid-cols-2 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="max-w-[32ch] text-sm leading-relaxed text-ink-foreground/60">{c('footer.description')}</p>
            <p className="mt-4 text-xs text-ink-foreground/60">{t(info.location)}</p>
          </div>

          <nav aria-label="Footer" className="md:col-span-2 md:col-start-6">
            <h2 className="text-xs font-semibold text-ink-foreground/70">{c('footer.company')}</h2>
            <ul className="mt-4 space-y-2.5">
              {navigation.links
                .filter((l) => l.href !== '/')
                .map((link) => (
                  <li key={link.href}>
                    <Link to={link.href} className={linkClass}>{t(link.label)}</Link>
                  </li>
                ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <h2 className="text-xs font-semibold text-ink-foreground/70">{c('footer.services')}</h2>
            <ul className="mt-4 space-y-2.5">
              {(serviceItems ?? []).map((service) => (
                <li key={service.id}>
                  <Link to={`/services/${service.id}`} className={linkClass}>
                    {language === 'am' ? service.title_am || service.title_en : service.title_en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold text-ink-foreground/70">{c('footer.contact')}</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href={`mailto:${info.email}`} className={`${linkClass} break-all`}>{info.email}</a>
              </li>
              <li>
                <a href={`tel:${info.phone.replace(/\s/g, '')}`} className={linkClass}>{info.phone}</a>
              </li>
              <li>
                <a href={whatsappLink(whatsapp)} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-1 ${linkClass}`}>
                  WhatsApp <ArrowUpRight className="size-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-ink-foreground/10 pt-8 text-xs text-ink-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {c('footer.rights')}</p>
          <Link to="/privacy" className="transition-colors hover:text-ink-foreground">{c('footer.privacy')}</Link>
        </div>
      </div>
      <p aria-hidden="true" lang="am" className="-mb-[0.3em] select-none whitespace-nowrap text-center text-[21vw] font-semibold leading-none text-ink-foreground/[0.06]">ብሩክ AI</p>
    </footer>
  );
});

Footer.displayName = 'Footer';

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { contactInfo, uiStrings } from '@/config/content';
import { ContactForm } from '@/components/ContactForm';
import { useContactInfo } from '@/hooks/useSiteContent';
import { SubPageHero } from '@/components/sections/SubPageHero';

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const { data: dynamicContactInfo } = useContactInfo();

  const info = dynamicContactInfo
    ? {
        address: { en: dynamicContactInfo.address_en, am: dynamicContactInfo.address_am },
        location: { en: dynamicContactInfo.location_en, am: dynamicContactInfo.location_am },
        email: dynamicContactInfo.email,
        phone: dynamicContactInfo.phone,
        hours: { en: dynamicContactInfo.hours_en, am: dynamicContactInfo.hours_am },
      }
    : contactInfo;

  const details = [
    { label: { en: 'Email', am: 'ኢሜይል' }, value: info.email, href: `mailto:${info.email}`, latin: true },
    { label: { en: 'Phone', am: 'ስልክ' }, value: info.phone, href: `tel:${info.phone.replace(/\s/g, '')}`, latin: true },
    { label: { en: 'Office', am: 'ቢሮ' }, value: `${t(info.address)}, ${t(info.location)}`, latin: false },
    { label: { en: 'Hours', am: 'የስራ ሰዓት' }, value: t(info.hours), latin: false },
  ];

  return (
    <div className="min-h-screen bg-[var(--paper)]">
      <Navbar />
      <main id="main-content">
        <SubPageHero
          eyebrow={t({ en: 'Contact', am: 'ያግኙን' })}
          title={t(uiStrings.getInTouch)}
          description={t({
            en: 'Describe the project or the problem. We will reply with questions or a proposal.',
            am: 'ፕሮጀክቱን ወይም ችግሩን ይግለጹ። በጥያቄ ወይም በሃሳብ እንመልስልዎታለን።',
          })}
        />

        <section className="section-padding-compact border-t border-[var(--hairline)]">
          <div className="container-custom grid gap-16 md:grid-cols-12">
            <div className="md:col-span-7">
              <ContactForm />
            </div>

            <dl className="rule-list border-y border-[var(--hairline)] md:col-span-4 md:col-start-9 md:self-start">
              {details.map((item) => (
                <div key={item.label.en} className="py-6">
                  <dt className="text-[13px] font-medium text-[var(--ink-2)]">{t(item.label)}</dt>
                  <dd className="mt-1.5 break-words text-[16px] text-[var(--ink)]">
                    {item.href ? (
                      <a
                        href={item.href}
                        lang={item.latin ? 'en' : undefined}
                        className="link-underline min-h-11 py-1 tabular-nums"
                      >
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;

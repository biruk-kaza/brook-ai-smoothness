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
    { label: { en: 'Email', am: 'ኢሜይል' }, value: info.email, href: `mailto:${info.email}` },
    { label: { en: 'Phone', am: 'ስልክ' }, value: info.phone, href: `tel:${info.phone.replace(/\s/g, '')}` },
    { label: { en: 'Office', am: 'ቢሮ' }, value: `${t(info.address)}, ${t(info.location)}` },
    { label: { en: 'Hours', am: 'የስራ ሰዓት' }, value: t(info.hours) },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <SubPageHero
          title={t(uiStrings.getInTouch)}
          description={t({
            en: 'Describe the project or the problem. We will reply with questions or a proposal.',
            am: 'ፕሮጀክቱን ወይም ችግሩን ይግለጹ። በጥያቄ ወይም በሃሳብ እንመልስልዎታለን።',
          })}
        />

        <section className="border-t border-border pb-20 pt-12 md:pb-32 md:pt-20">
          <div className="container-custom grid gap-16 md:grid-cols-12">
            <div className="md:col-span-7">
              <ContactForm />
            </div>

            <dl className="rule-list border-y border-border md:col-span-4 md:col-start-9 md:self-start">
              {details.map((item) => (
                <div key={item.label.en} className="py-5">
                  <dt className="text-sm text-muted-foreground">{t(item.label)}</dt>
                  <dd className="mt-1 break-words">
                    {item.href ? (
                      <a href={item.href} className="link-underline">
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

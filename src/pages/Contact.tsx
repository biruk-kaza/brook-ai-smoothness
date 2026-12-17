import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { contactInfo, uiStrings } from '@/config/content';
import { ContactForm } from '@/components/ContactForm';
import { useContactInfo } from '@/hooks/useSiteContent';
import { SubPageHero } from '@/components/sections/SubPageHero';
import { Mail, Phone, MapPin, Clock, MessageCircle } from 'lucide-react';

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
    { icon: Mail, label: { en: 'Email', am: 'ኢሜይል' }, value: info.email, href: `mailto:${info.email}` },
    { icon: Phone, label: { en: 'Phone', am: 'ስልክ' }, value: info.phone, href: `tel:${info.phone.replace(/\s/g, '')}` },
    { icon: MessageCircle, label: { en: 'WhatsApp', am: 'ዋትስአፕ' }, value: '+251 9 49977197', href: 'https://wa.me/251949977197' },
    { icon: MapPin, label: { en: 'Office', am: 'ቢሮ' }, value: `${t(info.address)}, ${t(info.location)}` },
    { icon: Clock, label: { en: 'Hours', am: 'የስራ ሰዓት' }, value: t(info.hours) },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <SubPageHero
          title={t(uiStrings.getInTouch)}
          description={t({
            en: 'Describe your workflow, product idea, or bottleneck. We reply with clear questions or a scoped proposal.',
            am: 'የስራ ፍሰትዎን፣ የምርት ሃሳብዎን ወይም ችግርዎን ይግለጹ። በግልጽ ጥያቄ ወይም በዝርዝር ሃሳብ እንመልስልዎታለን።',
          })}
        />

        <section className="section-padding">
          <div className="container-custom grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            <div className="lg:col-span-5">
              <dl className="divide-y divide-border border-y border-border">
                {details.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label.en} className="flex items-start gap-3.5 p-5">
                      <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                        <Icon className="size-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <dt className="text-xs font-medium text-muted-foreground">{t(item.label)}</dt>
                        <dd className="mt-1 break-words text-sm font-medium text-foreground">
                          {item.href ? (
                            <a
                              href={item.href}
                              target={item.href.startsWith('http') ? '_blank' : undefined}
                              rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                              className="link-underline"
                            >
                              {item.value}
                            </a>
                          ) : (
                            item.value
                          )}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;

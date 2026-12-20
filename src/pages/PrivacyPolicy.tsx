import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { SubPageHero } from '@/components/sections/SubPageHero';
import { contactInfo } from '@/config/content';
import { useContactInfo } from '@/hooks/useSiteContent';
import { useCopy } from '@/hooks/useSiteCopy';
import type { Bi } from '@/config/editable';

const PrivacyPolicy: React.FC = () => {
  const { c, list, pick, language } = useCopy();
  const { data: dynamic } = useContactInfo();
  const sections = list<{ title: Bi; body: Bi }>('privacy.sections');

  const email = dynamic?.email ?? contactInfo.email;
  const address =
    language === 'am'
      ? dynamic?.address_am ?? contactInfo.address.am
      : dynamic?.address_en ?? contactInfo.address.en;

  // {email} and {address} always show the current contact details.
  const fill = (text: string) => text.split('{email}').join(email).split('{address}').join(address);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <SubPageHero title={c('privacy.title')} description={c('privacy.subtitle')} />

        <section className="section-padding">
          <div className="container-custom grid gap-10 md:grid-cols-12">
            <p className="text-xs font-medium text-muted-foreground md:col-span-3">{c('privacy.updated')}</p>
            <div className="space-y-6 md:col-span-8 md:col-start-5">
              {sections.map((section, i) => (
                <section key={i} className="studio-card space-y-2.5 p-6">
                  <h2 className="display-md">{pick(section.title)}</h2>
                  <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">{fill(pick(section.body))}</p>
                </section>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;

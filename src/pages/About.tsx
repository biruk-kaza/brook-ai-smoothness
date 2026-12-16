import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { aboutContent, uiStrings } from '@/config/content';
import { Loader2 } from 'lucide-react';
import { useAboutContent, useTeamMembers } from '@/hooks/useSiteContent';
import { SubPageHero } from '@/components/sections/SubPageHero';
import { CTASection } from '@/components/sections/CTASection';

const About: React.FC = () => {
  const { t, language } = useLanguage();
  const { data: pageContent } = useAboutContent();
  const { data: teamList } = useTeamMembers();

  if (!pageContent) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background" role="status" aria-label="Loading">
        <Loader2 className="size-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  const pick = (en: string, am: string) => (language === 'am' ? am : en);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <SubPageHero
          title={pick(pageContent.title_en, pageContent.title_am)}
          description={pick(pageContent.description_en, pageContent.description_am)}
        />

        <section className="section-padding border-t border-border">
          <div className="container-custom grid gap-14 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-5">
              <h2 className="display-md">{pick(pageContent.mission_title_en, pageContent.mission_title_am)}</h2>
              <p className="mt-5 text-muted-foreground">
                {pick(pageContent.mission_content_en, pageContent.mission_content_am)}
              </p>
            </div>
            <div className="md:col-span-5 md:col-start-8">
              <h2 className="display-md">{pick(pageContent.vision_title_en, pageContent.vision_title_am)}</h2>
              <p className="mt-5 text-muted-foreground">
                {pick(pageContent.vision_content_en, pageContent.vision_content_am)}
              </p>
            </div>
          </div>
        </section>

        <section className="section-padding bg-[#075B49] text-[#F5F5F0]" aria-labelledby="values-heading">
          <div className="container-custom grid gap-10 md:grid-cols-12">
            <h2 id="values-heading" className="display-lg md:col-span-5">{t({ en: 'What we hold to', am: 'የምንመራባቸው እሴቶች' })}</h2>
            <dl className="space-y-8 md:col-span-6 md:col-start-7">
              {[
                [pick('Clarity', 'ግልጽነት'), pick('We explain what we build in plain language.', 'የምንገነባውን በቀላል ቋንቋ እናስረዳለን።')],
                [pick('Usefulness', 'ጠቃሚነት'), pick('Technology earns its place by solving a real problem.', 'ቴክኖሎጂ ዋጋ የሚኖረው እውነተኛ ችግር ሲፈታ ነው።')],
                [pick('Local context', 'የአገር ውስጥ ሁኔታ'), pick('We design for Ethiopian languages and ways of working.', 'ለኢትዮጵያ ቋንቋዎች እና የአሰራር መንገዶች እንነድፋለን።')],
              ].map(([name, text]) => (
                <div key={name} className="border-t border-[#A9B8AD]/40 pt-5">
                  <dt className="font-serif text-2xl">{name}</dt>
                  <dd className="mt-2 text-[#F5F5F0]/80">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="border-t border-border py-14 md:py-20" aria-label={t({ en: 'BROOK AI in numbers', am: 'ብሩክ AI በቁጥር' })}>
          <dl className="container-custom grid grid-cols-2 gap-y-10 md:grid-cols-4">
            {aboutContent.stats.map((stat) => (
              <div key={stat.label.en}>
                <dd className="order-1 font-serif text-5xl tabular-nums md:text-6xl">{stat.value}</dd>
                <dt className="mt-2 text-sm text-muted-foreground">{t(stat.label)}</dt>
              </div>
            ))}
          </dl>
        </section>

        <section className="section-padding border-t border-border" aria-labelledby="team-heading">
          <div className="container-custom">
            <h2 id="team-heading" className="display-lg">{t(uiStrings.ourTeam)}</h2>

            <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {teamList?.map((member) => (
                <li key={member.id}>
                  {member.image_url && !member.image_url.endsWith('placeholder.svg') ? (
                    <img src={member.image_url} alt={member.name} loading="lazy" className="aspect-[4/5] w-full rounded object-cover" />
                  ) : (
                    <div aria-hidden="true" className="flex aspect-[4/5] w-full items-end rounded bg-[#A9B8AD] p-6 font-serif text-6xl text-[#101713]">
                      {member.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}
                    </div>
                  )}
                  <h3 className="display-md mt-5">{member.name}</h3>
                  <p className="mt-1 text-sm text-primary">{pick(member.role_en, member.role_am)}</p>
                  <p className="mt-3 text-muted-foreground">{pick(member.bio_en, member.bio_am)}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default About;

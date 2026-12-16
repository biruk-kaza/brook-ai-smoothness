import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { aboutContent, uiStrings } from '@/config/content';
import { useAboutContent, useTeamMembers } from '@/hooks/useSiteContent';
import { SubPageHero } from '@/components/sections/SubPageHero';
import { CTASection } from '@/components/sections/CTASection';

const About: React.FC = () => {
  const { t, language } = useLanguage();
  const { data: pageContent, isLoading } = useAboutContent();
  const { data: teamList } = useTeamMembers();

  const pick = (en: string, am: string) => (language === 'am' ? am : en);

  const safePage = pageContent ?? {
    title_en: 'About',
    title_am: 'ስለ እኛ',
    description_en:
      'We are an Ethiopian AI and software engineering agency in Addis Ababa.',
    description_am:
      'በአዲስ አበባ የሚገኝ የኢትዮጵያ የAI እና ሶፍትዌር ኢንጂነሪንግ ኤጀንሲ ነን።',
    mission_title_en: aboutContent.mission.title.en,
    mission_title_am: aboutContent.mission.title.am,
    mission_content_en: aboutContent.mission.content.en,
    mission_content_am: aboutContent.mission.content.am,
    vision_title_en: aboutContent.vision.title.en,
    vision_title_am: aboutContent.vision.title.am,
    vision_content_en: aboutContent.vision.content.en,
    vision_content_am: aboutContent.vision.content.am,
  };

  return (
    <div className="min-h-screen bg-[var(--paper)]">
      <Navbar />
      <main id="main-content">
        <SubPageHero
          eyebrow={t({ en: 'About us', am: 'ስለ እኛ' })}
          title={pick(safePage.title_en, safePage.title_am)}
          description={pick(safePage.description_en, safePage.description_am)}
        />

        {/* One large statement paragraph */}
        <section className="section-padding border-t border-[var(--hairline)]">
          <div className="container-custom">
            {isLoading && !pageContent ? (
              <div className="space-y-4 max-w-[42ch]">
                <div className="h-9 w-full animate-pulse bg-[var(--paper-2)]" />
                <div className="h-9 w-5/6 animate-pulse bg-[var(--paper-2)]" />
                <div className="h-9 w-2/3 animate-pulse bg-[var(--paper-2)]" />
              </div>
            ) : (
              <p className="font-serif text-[clamp(1.75rem,1.4rem+1.5vw,2.875rem)] leading-[1.28] text-[var(--ink)] max-w-[38ch] [text-wrap:balance]">
                {t({
                  en: 'We build calm, dependable automation and web software shaped around Ethiopian languages, teams, and day-to-day operations.',
                  am: 'ለኢትዮጵያ ቋንቋዎች፣ ቡድኖች እና የዕለት ተዕለት የስራ ሂደቶች የተስማማ፣ አስተማማኝ የAI አውቶሜሽን እና የድር ሶፍትዌር እንገነባለን።',
                })}
              </p>
            )}

            {/* Mission and Vision as two columns under a hairline with numeral index */}
            <div className="mt-16 grid gap-12 border-t border-[var(--hairline)] pt-12 md:mt-24 md:grid-cols-12 md:gap-8 md:pt-16">
              <div className="md:col-span-5">
                <span className="font-sans text-[13px] tabular-nums text-[var(--ink-3)]">01</span>
                <h2 className="display-md mt-3 text-[var(--ink)]">
                  {pick(safePage.mission_title_en, safePage.mission_title_am)}
                </h2>
                <p className="mt-4 text-[var(--ink-2)]">
                  {pick(safePage.mission_content_en, safePage.mission_content_am)}
                </p>
              </div>
              <div className="md:col-span-5 md:col-start-8">
                <span className="font-sans text-[13px] tabular-nums text-[var(--ink-3)]">02</span>
                <h2 className="display-md mt-3 text-[var(--ink)]">
                  {pick(safePage.vision_title_en, safePage.vision_title_am)}
                </h2>
                <p className="mt-4 text-[var(--ink-2)]">
                  {pick(safePage.vision_content_en, safePage.vision_content_am)}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Principles band */}
        <section
          data-surface="forest"
          className="section-padding bg-[var(--forest)] text-[var(--paper)]"
          aria-labelledby="values-heading"
        >
          <div className="container-custom grid gap-12 md:grid-cols-12">
            <h2 id="values-heading" className="display-lg text-[var(--paper)] md:col-span-5">
              {t({ en: 'What we hold to', am: 'የምንመራባቸው እሴቶች' })}
            </h2>
            <dl className="rule-list border-y border-[var(--hairline)] md:col-span-6 md:col-start-7">
              {[
                [
                  pick('Clarity', 'ግልጽነት'),
                  pick('We explain what we build in plain language.', 'የምንገነባውን በቀላል ቋንቋ እናስረዳለን።'),
                ],
                [
                  pick('Usefulness', 'ጠቃሚነት'),
                  pick('Technology earns its place by solving a real problem.', 'ቴክኖሎጂ ዋጋ የሚኖረው እውነተኛ ችግር ሲፈታ ነው።'),
                ],
                [
                  pick('Local context', 'የአገር ውስጥ ሁኔታ'),
                  pick('We design for Ethiopian languages and ways of working.', 'ለኢትዮጵያ ቋንቋዎች እና የአሰራር መንገዶች እንነድፋለን።'),
                ],
              ].map(([name, text]) => (
                <div key={name} className="py-7">
                  <dt className="font-serif text-2xl text-[var(--paper)]">{name}</dt>
                  <dd className="mt-2 text-[rgba(245,245,240,0.82)]">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Stats strip */}
        <section
          className="border-t border-[var(--hairline)] py-16 md:py-24"
          aria-label={t({ en: 'BROOK AI in numbers', am: 'ብሩክ AI በቁጥር' })}
        >
          <dl className="container-custom grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-0 md:divide-x md:divide-[var(--hairline)]">
            {aboutContent.stats.map((stat) => (
              <div key={stat.label.en} className="md:px-8 md:first:pl-0 md:last:pr-0">
                <dd className="font-serif text-5xl tabular-nums text-[var(--ink)] md:text-6xl">
                  {stat.value}
                </dd>
                <dt className="mt-2 text-sm text-[var(--ink-2)]">{t(stat.label)}</dt>
              </div>
            ))}
          </dl>
        </section>

        {/* Team */}
        {teamList && teamList.length > 0 && (
          <section className="section-padding border-t border-[var(--hairline)]" aria-labelledby="team-heading">
            <div className="container-custom">
              <p className="eyebrow mb-3">{t({ en: 'Team', am: 'ቡድናችን' })}</p>
              <h2 id="team-heading" className="display-lg">
                {t(uiStrings.ourTeam)}
              </h2>

              <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                {teamList.map((member) => {
                  const hasPhoto = Boolean(member.image_url && !member.image_url.endsWith('placeholder.svg'));
                  const initials = member.name
                    .split(' ')
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join('')
                    .toUpperCase();

                  return (
                    <li key={member.id} className="border-t border-[var(--hairline)] pt-6">
                      {hasPhoto ? (
                        <img
                          src={member.image_url}
                          alt={member.name}
                          loading="lazy"
                          className="mb-6 aspect-[4/3] w-full rounded-[2px] object-cover"
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          lang="en"
                          className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-[2px] border border-[var(--hairline-strong)] bg-[var(--paper-2)] font-serif text-lg text-[var(--forest)]"
                        >
                          {initials}
                        </span>
                      )}
                      <h3 className="display-md text-[var(--ink)]">{member.name}</h3>
                      <p className="mt-1.5 text-sm font-medium text-[var(--forest)]">
                        {pick(member.role_en, member.role_am)}
                      </p>
                      <p className="mt-3 text-[var(--ink-2)]">
                        {pick(member.bio_en, member.bio_am)}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        )}

        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default About;

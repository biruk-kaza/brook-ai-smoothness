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
  const { data: pageContent } = useAboutContent();
  const { data: teamList } = useTeamMembers();

  const safePage = pageContent ?? {
    title_en: 'About BROOK AI',
    title_am: 'ስለ ብሩክ AI',
    description_en: 'We are an AI automation and software engineering studio in Addis Ababa.',
    description_am: 'በአዲስ አበባ የሚገኝ የAI አውቶሜሽን እና ሶፍትዌር ኢንጂነሪንግ ስቱዲዮ ነን።',
    mission_title_en: aboutContent.mission.title.en,
    mission_title_am: aboutContent.mission.title.am,
    mission_content_en: aboutContent.mission.content.en,
    mission_content_am: aboutContent.mission.content.am,
    vision_title_en: aboutContent.vision.title.en,
    vision_title_am: aboutContent.vision.title.am,
    vision_content_en: aboutContent.vision.content.en,
    vision_content_am: aboutContent.vision.content.am,
  };

  const pick = (en: string, am: string) => (language === 'am' ? am : en);

  const values = [
    [
      pick('Clarity', 'ግልጽነት'),
      pick('We explain every system in plain language with zero jargon or hidden complexity.', 'እያንዳንዱን ሥርዓት ያለ ውስብስብ ቃላት በቀላል ቋንቋ እናስረዳለን።'),
    ],
    [
      pick('Usefulness', 'ጠቃሚነት'),
      pick('Technology earns its place only when it removes real friction for your team.', 'ቴክኖሎጂ ዋጋ የሚኖረው ለቡድንዎ እውነተኛ ችግር ሲፈታ ብቻ ነው።'),
    ],
    [
      pick('Local context', 'የአገር ውስጥ ሁኔታ'),
      pick('Engineered for Ethiopian languages, payment rails, and day-to-day operations.', 'ለኢትዮጵያ ቋንቋዎች፣ የክፍያ ዘዴዎች እና የዕለት ተዕለት አሰራሮች የተነደፈ።'),
    ],
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <SubPageHero
          title={pick(safePage.title_en, safePage.title_am)}
          description={pick(safePage.description_en, safePage.description_am)}
        />

        <section className="section-padding">
          <div className="container-custom grid gap-6 md:grid-cols-2">
            <div className="border-t border-border pt-8">
              <h2 className="display-lg">{pick(safePage.mission_title_en, safePage.mission_title_am)}</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {pick(safePage.mission_content_en, safePage.mission_content_am)}
              </p>
            </div>
            <div className="border-t border-border pt-8">
              <h2 className="display-lg">{pick(safePage.vision_title_en, safePage.vision_title_am)}</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {pick(safePage.vision_content_en, safePage.vision_content_am)}
              </p>
            </div>
          </div>
        </section>

        <section className="section-padding" aria-labelledby="values-heading">
          <div className="container-custom">
            <div className="max-w-xl">
              <h2 id="values-heading" className="display-lg mt-2">
                {t({ en: 'What guides our engineering', am: 'ኢንጂነሪንጋችንን የሚመሩ እሴቶች' })}
              </h2>
            </div>
            <dl className="mt-10 grid gap-6 md:grid-cols-3">
              {values.map(([name, text]) => (
                <div key={name} className="border-t border-border pt-6">
                  <dt className="text-lg font-semibold tracking-tight text-foreground">{name}</dt>
                  <dd className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="border-t border-border py-14 md:py-16" aria-label={t({ en: 'BROOK AI in numbers', am: 'ብሩክ AI በቁጥር' })}>
          <dl className="container-custom grid grid-cols-2 gap-8 md:grid-cols-4">
            {aboutContent.stats.map((stat) => (
              <div key={stat.label.en} className="border-t border-border pt-6">
                <dd className="text-5xl font-light tabular-nums text-foreground md:text-7xl">
                  {stat.value}
                </dd>
                <dt className="mt-1.5 text-xs font-medium text-muted-foreground">{t(stat.label)}</dt>
              </div>
            ))}
          </dl>
        </section>

        <section className="section-padding border-t border-border" aria-labelledby="team-heading">
          <div className="container-custom">
            <h2 id="team-heading" className="display-lg mt-2">
              {t(uiStrings.ourTeam)}
            </h2>

            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {teamList?.map((member) => {
                const initials = member.name
                  .split(' ')
                  .map((w) => w[0])
                  .slice(0, 2)
                  .join('')
                  .toUpperCase();

                return (
                  <li key={member.id} className="">
                    {member.image_url && !member.image_url.endsWith('placeholder.svg') ? (
                      <img
                        src={member.image_url}
                        alt={member.name}
                        loading="lazy"
                        className="aspect-[4/5] w-full rounded-[2rem] object-cover"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="flex aspect-[4/5] w-full items-center justify-center rounded-[2rem] border border-border bg-secondary/60 text-3xl font-semibold tracking-tight text-primary"
                      >
                        {initials}
                      </div>
                    )}
                    <h3 className="display-md mt-5 text-foreground">{member.name}</h3>
                    <p className="mt-1 text-xs font-medium text-primary">{pick(member.role_en, member.role_am)}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {pick(member.bio_en, member.bio_am)}
                    </p>
                  </li>
                );
              })}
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

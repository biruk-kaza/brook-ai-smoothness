import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { heroContent } from '@/config/content';
import { useHomeContent } from '@/hooks/useSiteContent';

/** Signature visual: scattered work joining into one brook. */
const Confluence: React.FC = () => {
  const { t } = useLanguage();
  const inputs = [
    { x: 70, label: t({ en: 'Messages', am: 'መልዕክቶች' }) },
    { x: 200, label: t({ en: 'Bookings', am: 'ቀጠሮዎች' }) },
    { x: 330, label: t({ en: 'Invoices', am: 'ደረሰኞች' }) },
  ];
  const result = t({ en: 'One clear workflow', am: 'አንድ ግልጽ የሥራ ፍሰት' });
  return (
    <svg viewBox="0 0 400 460" role="img" aria-label={`${inputs.map((i) => i.label).join(', ')}: ${result}`} className="w-full rounded bg-[#075B49] text-[#F5F5F0]">
      {inputs.map(({ x, label }, n) => (
        <g key={x}>
          <text x={x} y="48" textAnchor="middle" fill="currentColor" fontSize="14">{label}</text>
          {[-18, -6, 6, 18].map((d) => (
            <path key={d} className="stream-draw" pathLength={1} fill="none" stroke="#A9B8AD" strokeOpacity="0.7"
              style={{ animationDelay: `${n * 0.2}s` }}
              d={`M${x + d} 68 C ${x + d} 190, ${200 + d / 3} 200, ${200 + d / 3} 320 V 385`} />
          ))}
        </g>
      ))}
      <circle cx="200" cy="388" r="9" fill="currentColor" />
      <text x="200" y="430" textAnchor="middle" fill="currentColor" fontSize="18">{result}</text>
    </svg>
  );
};

export const Hero: React.FC = () => {
  const { t, language } = useLanguage();
  const { user } = useAuth();
  const { data: content } = useHomeContent();

  const copy = content
    ? {
        title: { en: content.title_en, am: content.title_am },
        highlight: { en: content.highlight_en, am: content.highlight_am },
        subtitle: { en: content.subtitle_en, am: content.subtitle_am },
        primary: { en: content.cta_primary_en, am: content.cta_primary_am },
        secondary: { en: content.cta_secondary_en, am: content.cta_secondary_am },
      }
    : {
        title: heroContent.title,
        highlight: heroContent.highlight,
        subtitle: heroContent.subtitle,
        primary: heroContent.cta.primary,
        secondary: heroContent.cta.secondary,
      };

  // Headline and its continuation read as one sentence; no single-word accenting.
  const headline = [t(copy.title), t(copy.highlight)].filter(Boolean).join(' ');
  return (
    <section className="pb-16 pt-28 md:pb-24 md:pt-36">
      <div className="container-custom grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
        <p className="mb-5 text-sm text-primary">{t({ en: 'An Ethiopian AI and technology company', am: 'የኢትዮጵያ የአርቴፊሻል ኢንተለጀንስ እና ቴክኖሎጂ ድርጅት' })}</p>
        <h1 className="display-xl max-w-[16ch] lg:!text-[4.25rem]" lang={language}>
          {headline}
        </h1>
        <p className="lede mt-8 md:mt-10">{t(copy.subtitle)}</p>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Button asChild size="lg">
            <Link to={user ? '/admin' : '/sign-up'}>
              {user ? 'Dashboard' : t(copy.primary)}
              <ArrowRight />
            </Link>
          </Button>
          <Link
            to="/services"
            className="link-underline py-1 text-[0.95rem] text-muted-foreground hover:text-foreground"
          >
            {t(copy.secondary)}
          </Link>
        </div>
        </div>
        <div className="mx-auto w-full max-w-[440px] lg:col-span-5">
          <Confluence />
        </div>
      </div>
    </section>
  );
};

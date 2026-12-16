import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { heroContent, uiStrings } from '@/config/content';
import { useHomeContent } from '@/hooks/useSiteContent';
import { BrookLines } from '@/components/BrookLines';

/**
 * Render headline cleanly:
 * - Binds a trailing Amharic preposition "ከ " to the next word with a non-breaking space
 * - Keeps "BROOK AI" / "ብሩክ AI" / "ብሩክ ኤአይ" unbreakable on one span
 */
function renderHeadlineSegments(text: string): React.ReactNode {
  const normalized = text.replace(/\s+/g, ' ').trim();
  const withNbsp = normalized.replace(/(\s|^)ከ\s+/g, '$1ከ\u00A0');
  const parts = withNbsp.split(/(BROOK\s+AI|ብሩክ\s+AI|ብሩክ\s+ኤአይ)/g);

  return parts.map((part, idx) => {
    if (/^BROOK\s+AI$/i.test(part)) {
      return (
        <span key={idx} lang="en" className="whitespace-nowrap">
          {part}
        </span>
      );
    }
    if (/^(ብሩክ\s+AI|ብሩክ\s+ኤአይ)$/.test(part)) {
      return (
        <span key={idx} className="whitespace-nowrap">
          {part}
        </span>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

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

  const rawHeadline = [t(copy.title), t(copy.highlight)].filter(Boolean).join(' ');

  return (
    <section className="pb-16 pt-28 md:pb-24 md:pt-36">
      <div className="container-custom grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <p className="eyebrow mb-5">
            {t({
              en: 'An Ethiopian AI and technology company',
              am: 'የኢትዮጵያ የአርቴፊሻል ኢንተለጀንስ እና ቴክኖሎጂ ድርጅት',
            })}
          </p>

          <h1 className="display-xl max-w-[16ch]" lang={language}>
            {renderHeadlineSegments(rawHeadline)}
          </h1>

          <p className="lede mt-8">{t(copy.subtitle)}</p>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button asChild size="lg">
              <Link to={user ? '/admin' : '/sign-up'}>
                {user ? t(uiStrings.dashboard) : t(copy.primary)}
                <ArrowRight />
              </Link>
            </Button>

            <Link
              to="/services"
              className="inline-flex min-h-11 items-center text-[15px] text-[var(--ink-2)] hover:text-[var(--ink)]"
            >
              <span className="link-underline py-1">{t(copy.secondary)}</span>
            </Link>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[460px] lg:col-span-5 lg:max-w-none">
          <BrookLines
            variant="hero"
            labels={[
              t({ en: 'Messages', am: 'መልዕክቶች' }),
              t({ en: 'Bookings', am: 'ቀጠሮዎች' }),
              t({ en: 'Invoices', am: 'ደረሰኞች' }),
            ]}
            caption={t({ en: 'One clear workflow', am: 'አንድ ግልጽ የሥራ ፍሰት' })}
          />
        </div>
      </div>
    </section>
  );
};

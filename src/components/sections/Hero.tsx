import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Cpu, CalendarCheck, FileSpreadsheet, MessageSquare } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useIsAdmin } from '@/hooks/useIsAdmin';
import { useCopy } from '@/hooks/useSiteCopy';
import type { Bi } from '@/config/editable';
import { heroContent } from '@/config/content';
import { useHomeContent } from '@/hooks/useSiteContent';

type Workflow = {
  tab: Bi;
  triggerTitle: Bi;
  triggerMeta: Bi;
  processorTitle: Bi;
  processorDetail: Bi;
  outputTitle: Bi;
  outputMeta: Bi;
};

const ICONS = [MessageSquare, CalendarCheck, FileSpreadsheet];

const WorkflowStream: React.FC = () => {
  const { pick, list, language } = useCopy();
  const t = pick;
  const WORKFLOWS = list<Workflow>('home.workflows');
  const still = useReducedMotion();
  const [[rawFlow, step], setState] = useState([0, 0]);
  const [paused, setPaused] = useState(false);
  const phase = still ? 2 : step;
  const flow = WORKFLOWS.length ? Math.min(rawFlow, WORKFLOWS.length - 1) : 0;
  const active = WORKFLOWS[flow];

  useEffect(() => {
    if (still || paused || WORKFLOWS.length < 2) return;
    const id = setTimeout(
      () => setState(step < 2 ? [flow, step + 1] : [(flow + 1) % WORKFLOWS.length, 0]),
      step < 2 ? 2000 : 3000,
    );
    return () => clearTimeout(id);
  }, [flow, step, paused, still, WORKFLOWS.length]);

  if (!active) return null;

  const stations = [
    { title: active.triggerTitle, text: active.triggerMeta, Icon: ICONS[flow % ICONS.length] },
    { title: active.processorTitle, text: active.processorDetail, Icon: Cpu },
    { title: active.outputTitle, text: active.outputMeta, Icon: Check },
  ];

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="flex flex-wrap gap-6 border-b border-border" role="group" aria-label={language === 'am' ? 'ናሙና የስራ ፍሰቶች' : 'Sample workflows'}>
        {WORKFLOWS.map((w, i) => (
          <button key={i} type="button" aria-pressed={i === flow} onClick={() => setState([i, 0])}
            className={`relative -mb-px border-b-2 pb-3 text-sm font-medium transition-colors ${i === flow ? 'border-[hsl(var(--flow))] text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'}`}>
            {t(w.tab)}
            {i === flow && !still && <span aria-hidden="true" className="progress absolute inset-x-0 -bottom-0.5 h-0.5 bg-foreground" style={{ animationPlayState: paused ? 'paused' : 'running' }} />}
          </button>
        ))}
      </div>

      <ol className="grid gap-8 pt-8 md:grid-cols-3 md:gap-0">
        {stations.map(({ title, text, Icon }, i) => (
          <li key={i}>
            <div className="flex items-center">
              <span className="relative grid size-14 shrink-0 place-items-center">
                {i === 1 && phase === 1 && <span className="ripple absolute inset-0 rounded-full border border-[hsl(var(--flow))]" />}
                <span className={`grid size-14 place-items-center rounded-full border transition-colors duration-500 ${phase >= i ? 'border-[hsl(var(--flow))] bg-[hsl(var(--flow)/0.14)]' : 'border-border bg-card'}`}>
                  <Icon className="size-5" />
                </span>
              </span>
              {i < 2 && (
                <span aria-hidden="true" className="hidden h-px flex-1 bg-border md:block">
                  <span className={`block h-full origin-left bg-[hsl(var(--flow))] transition-transform duration-1000 ${phase > i ? 'scale-x-100' : 'scale-x-0'}`} />
                </span>
              )}
            </div>
            <div className={`mt-4 max-w-[30ch] transition-opacity duration-500 md:pr-6 ${phase >= i ? '' : 'opacity-40'}`}>
              <h3 className="text-lg font-medium">{t(title)}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{t(text)}</p>
            </div>
            {i < 2 && <span aria-hidden="true" className={`ml-7 mt-4 block h-8 w-px md:hidden ${phase > i ? 'bg-[hsl(var(--flow))]' : 'bg-border'}`} />}
          </li>
        ))}
      </ol>
    </div>
  );
};

export const Hero: React.FC = () => {
  const { t, language } = useLanguage();
  const { isAdmin } = useIsAdmin();
  const { data: content } = useHomeContent();

  const title = content
    ? [t({ en: content.title_en, am: content.title_am }), t({ en: content.highlight_en, am: content.highlight_am })]
    : [t(heroContent.title), t(heroContent.highlight)];
  const words = title.filter(Boolean).join(' ').split(' ');
  const subtitle = content ? { en: content.subtitle_en, am: content.subtitle_am } : heroContent.subtitle;
  const primary = content ? { en: content.cta_primary_en, am: content.cta_primary_am } : heroContent.cta.primary;
  const secondary = content ? { en: content.cta_secondary_en, am: content.cta_secondary_am } : heroContent.cta.secondary;

  return (
    <section className="pb-20 pt-32 md:pb-28 md:pt-44">
      <div className="container-custom">
        <h1 className="display-xl max-w-[16ch]" lang={language}>
          {words.map((word, i) => (
            <React.Fragment key={`${language}-${i}`}>
              <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                <span className="rise" style={{ animationDelay: `${i * 60}ms` }}>{word}</span>
              </span>{' '}
            </React.Fragment>
          ))}
        </h1>
        <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="lede">{t(subtitle)}</p>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button asChild size="lg"><Link to={isAdmin ? '/admin' : '/contact'}>{isAdmin ? 'Dashboard' : t(primary)}</Link></Button>
            <Button asChild variant="outline" size="lg"><Link to="/services">{t(secondary)}</Link></Button>
          </div>
        </div>
        <div className="mt-20 md:mt-28"><WorkflowStream /></div>
      </div>
    </section>
  );
};

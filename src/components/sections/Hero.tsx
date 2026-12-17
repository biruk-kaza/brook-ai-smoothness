import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Cpu, CalendarCheck, FileSpreadsheet, MessageSquare } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { heroContent } from '@/config/content';
import { useHomeContent } from '@/hooks/useSiteContent';

interface WorkflowSpec {
  id: string;
  tab: { en: string; am: string };
  trigger: { title: { en: string; am: string }; meta: { en: string; am: string } };
  processor: { title: { en: string; am: string }; detail: { en: string; am: string } };
  output: { title: { en: string; am: string }; meta: { en: string; am: string } };
  latency: string;
  icon: React.ComponentType<{ className?: string }>;
}

const WORKFLOWS: WorkflowSpec[] = [
  {
    id: 'inbox',
    tab: { en: 'Customer Inbox', am: 'የደንበኛ መልዕክት' },
    trigger: {
      title: { en: 'Telegram & WhatsApp Inquiry', am: 'ቴሌግራም እና ዋትስአፕ ጥያቄ' },
      meta: { en: 'Amharic / English message received', am: 'በአማርኛ / እንግሊዝኛ መልዕክት ደርሷል' },
    },
    processor: {
      title: { en: 'BROOK AI Router', am: 'ብሩክ AI አስተላላፊ' },
      detail: { en: 'Classifies intent, checks catalog & drafts reply', am: 'ፍላጎትን ይለያል፣ ካታሎግን ያጣራል፣ መልስ ያዘጋጃል' },
    },
    output: {
      title: { en: 'Instant Reply & CRM Log', am: 'ፈጣን መልስ እና CRM ምዝገባ' },
      meta: { en: 'Synced to team dashboard', am: 'ወደ ቡድን ዳሽቦርድ ተመዝግቧል' },
    },
    latency: '1.2s',
    icon: MessageSquare,
  },
  {
    id: 'booking',
    tab: { en: 'Bookings', am: 'ቀጠሮዎች' },
    trigger: {
      title: { en: 'Client Consultation Request', am: 'የደንበኛ ቀጠሮ ጥያቄ' },
      meta: { en: 'Web form or chat slot selected', am: 'ከድረ-ገጽ ወይም ቻት ሰዓት ተመርጧል' },
    },
    processor: {
      title: { en: 'Schedule & Prep Agent', am: 'የቀጠሮ እና ዝግጅት ወኪል' },
      detail: { en: 'Verifies availability & creates brief', am: 'ክፍት ሰዓት ያረጋግጣል፣ ማጠቃለያ ያዘጋጃል' },
    },
    output: {
      title: { en: 'Calendar Invite Sent', am: 'የቀጠሮ ግብዣ ተልኳል' },
      meta: { en: 'SMS + Email confirmation delivered', am: 'በSMS እና ኢሜይል ማረጋገጫ ተልኳል' },
    },
    latency: '0.8s',
    icon: CalendarCheck,
  },
  {
    id: 'invoice',
    tab: { en: 'Invoices', am: 'ደረሰኞች' },
    trigger: {
      title: { en: 'PDF Receipt / Order Sheet', am: 'PDF ደረሰኝ / የትዕዛዝ ዝርዝር' },
      meta: { en: 'Uploaded by operations staff', am: 'በኦፕሬሽን ቡድን ተጭኗል' },
    },
    processor: {
      title: { en: 'Document Extraction Engine', am: 'የሰነድ መረጃ ማውጫ' },
      detail: { en: 'Extracts line items, VAT & ETB totals', am: 'ዝርዝሮችን፣ VAT እና የብር ድምርን ያወጣል' },
    },
    output: {
      title: { en: 'Reconciled Ledger Entry', am: 'የተመዘገበ የሂሳብ መዝገብ' },
      meta: { en: 'Exported to ERP & Google Sheets', am: 'ወደ ERP እና Google Sheets ተልኳል' },
    },
    latency: '1.6s',
    icon: FileSpreadsheet,
  },
];

const WorkflowStream: React.FC = () => {
  const { t } = useLanguage();
  const still = useReducedMotion();
  const [[flow, step], setState] = useState([0, 0]);
  const [paused, setPaused] = useState(false);
  const phase = still ? 2 : step;
  const active = WORKFLOWS[flow];

  useEffect(() => {
    if (still || paused) return;
    const id = setTimeout(
      () => setState(step < 2 ? [flow, step + 1] : [(flow + 1) % WORKFLOWS.length, 0]),
      step < 2 ? 2000 : 3000,
    );
    return () => clearTimeout(id);
  }, [flow, step, paused, still]);

  const stations = [
    { title: active.trigger.title, text: active.trigger.meta, Icon: active.icon },
    { title: active.processor.title, text: active.processor.detail, Icon: Cpu },
    { title: active.output.title, text: active.output.meta, Icon: Check },
  ];

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="flex flex-wrap gap-6 border-b border-border" role="group" aria-label="Sample workflows">
        {WORKFLOWS.map((w, i) => (
          <button key={w.id} type="button" aria-pressed={i === flow} onClick={() => setState([i, 0])}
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
              <h2 className="text-lg font-medium">{t(title)}</h2>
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
  const { user } = useAuth();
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
            <Button asChild size="lg"><Link to={user ? '/admin' : '/contact'}>{user ? 'Dashboard' : t(primary)}</Link></Button>
            <Button asChild variant="outline" size="lg"><Link to="/services">{t(secondary)}</Link></Button>
          </div>
        </div>
        <div className="mt-20 md:mt-28"><WorkflowStream /></div>
      </div>
    </section>
  );
};

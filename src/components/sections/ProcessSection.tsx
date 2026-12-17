import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

export const ProcessSection: React.FC = () => {
  const { t } = useLanguage();
  const still = useReducedMotion();
  const steps = [
    {
      step: '01',
      title: { en: 'Discover', am: 'ማዳመጥ' },
      desc: {
        en: 'We map your current operations and pinpoint where manual bottlenecks slow the team down.',
        am: 'የአሁኑን የስራ ሂደትዎን እናጠናለን፣ ጊዜ የሚባክንባቸውን ቦታዎች እንለያለን።',
      },
    },
    {
      step: '02',
      title: { en: 'Architect', am: 'ማቀድ' },
      desc: {
        en: 'We define clear scope, milestones, and measurable targets before writing production code.',
        am: 'ግልጽ የስራ ወሰን፣ ደረጃዎች እና የሚለኩ ግቦችን አስቀድመን እንነድፋለን።',
      },
    },
    {
      step: '03',
      title: { en: 'Build', am: 'መገንባት' },
      desc: {
        en: 'We ship in fast, verifiable increments your team can test in real workflows.',
        am: 'ቡድንዎ በቀጥታ ሊሞክራቸው በሚችሉ ፈጣን ደረጃዎች እንገነባለን።',
      },
    },
    {
      step: '04',
      title: { en: 'Support', am: 'ድጋፍ' },
      desc: {
        en: 'We monitor reliability, train your staff, and iterate as your business scales.',
        am: 'አስተማማኝነትን እንከታተላለን፣ ቡድንዎን እናሰለጥናለን፣ እያሳደግን እንቀጥላለን።',
      },
    },
  ];
  return (
    <section className="section-padding" aria-labelledby="process-heading">
      <div className="container-custom">
        <div className="rounded-[2.5rem] bg-[hsl(192_55%_9%)] p-8 text-white md:p-14">
          <h2 id="process-heading" className="display-lg">{t({ en: 'How we deliver', am: 'እንዴት እንደምንሰራ' })}</h2>
          <motion.div aria-hidden="true" className="mt-12 h-px origin-left bg-[hsl(184_100%_58%)]"
            initial={{ scaleX: still ? 1 : 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.6 }} />
          <ol className="grid gap-10 pt-6 md:grid-cols-4 md:gap-6">
            {steps.map((item) => (
              <li key={item.step}>
                <span className="text-sm text-[hsl(184_100%_58%)]">{item.step}</span>
                <h3 className="display-md mt-3">{t(item.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{t(item.desc)}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

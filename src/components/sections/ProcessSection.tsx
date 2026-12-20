import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useCopy } from '@/hooks/useSiteCopy';
import type { Bi } from '@/config/editable';

type Step = { title: Bi; desc: Bi };

export const ProcessSection: React.FC = () => {
  const { c, list, pick } = useCopy();
  const still = useReducedMotion();
  const steps = list<Step>('process.steps');
  if (!steps.length) return null;

  return (
    <section className="section-padding" aria-labelledby="process-heading">
      <div className="container-custom">
        <div className="rounded-[2.5rem] border border-ink-soft/40 bg-ink p-8 text-ink-foreground md:p-14">
          <h2 id="process-heading" className="display-lg">{c('process.heading')}</h2>
          <motion.div aria-hidden="true" className="mt-12 h-px origin-left bg-flow-ink"
            initial={{ scaleX: still ? 1 : 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.6 }} />
          <ol className="grid gap-10 pt-6 md:grid-cols-4 md:gap-6">
            {steps.map((item, i) => (
              <li key={i}>
                <span className="text-sm tabular-nums text-flow-ink">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="display-md mt-3">{pick(item.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-foreground/70">{pick(item.desc)}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

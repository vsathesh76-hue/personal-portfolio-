import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, CheckCircle2, Compass, Sparkles } from 'lucide-react';
import { JAPANESE_JOURNEY } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const statusBadgeStyle = (status: string) => {
  switch (status) {
    case 'Passed':
      return 'border-vermilion-500/40 bg-vermilion-500/15 text-vermilion-600 dark:text-rose-300';
    case 'Completed':
      return 'border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300';
    case 'In Progress':
      return 'border-blue-500/35 bg-blue-500/10 text-blue-700 dark:border-sky-400/35 dark:bg-sky-400/10 dark:text-sky-300';
    default:
      return 'border-slate-300 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-navy-850 dark:text-slate-300';
  }
};

export const JapaneseJourneySection: React.FC = () => {
  return (
    <section
      id="japanese-journey"
      className="relative overflow-hidden border-t border-slate-200/70 bg-jp-pattern py-20 dark:border-slate-800/70 sm:py-24"
    >
      {/* Subtle vermilion radial accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-16 h-72 w-72 rounded-full bg-vermilion-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
          <SectionHeader
            eyebrow="Japanese Language Journey"
            jpAccent={JAPANESE_JOURNEY.headingJp}
            accentTone="vermilion"
            title="Disciplined Progress Toward Japanese Fluency"
            subtitle={JAPANESE_JOURNEY.summary}
          />

          {/* Hanko-style Seal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="mb-8 flex shrink-0 items-center gap-4 rounded-2xl border border-vermilion-500/25 bg-white/90 p-5 shadow-sm backdrop-blur-sm dark:bg-navy-900/90 lg:mb-0"
          >
            <div className="flex h-16 w-16 flex-col items-center justify-center rounded-xl border-2 border-vermilion-500/80 bg-vermilion-500/5 font-jp text-vermilion-600 dark:text-rose-300">
              <span className="text-base font-bold leading-none">五級</span>
              <span className="mt-1 text-[10px] font-semibold tracking-wider">合格</span>
            </div>
            <div>
              <p className="font-jp text-sm font-bold text-slate-900 dark:text-white">
                {JAPANESE_JOURNEY.mottoJp}
              </p>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                &ldquo;{JAPANESE_JOURNEY.mottoEn}&rdquo;
              </p>
              <p className="mt-1.5 font-mono text-[11px] font-semibold text-vermilion-600 dark:text-rose-300">
                NAT-TEST 5Q (N5) Passed • Studying N4
              </p>
            </div>
          </motion.div>
        </div>

        {/* Visual Learning Timeline */}
        <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {JAPANESE_JOURNEY.timeline.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className={`relative flex flex-col justify-between rounded-2xl border bg-white/95 p-6 shadow-sm dark:bg-navy-900/95 ${
                step.status === 'Passed'
                  ? 'border-vermilion-500/45 ring-1 ring-vermilion-500/20'
                  : step.status === 'In Progress'
                  ? 'border-blue-500/45 ring-1 ring-blue-500/15 dark:border-sky-400/40'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {step.phase}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusBadgeStyle(
                      step.status
                    )}`}
                  >
                    {step.status}
                  </span>
                </div>

                <p className="mt-3 font-jp text-xs font-medium tracking-wider text-vermilion-600 dark:text-rose-300">
                  {step.jpLabel}
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {step.summary}
                </p>
              </div>

              <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 dark:border-slate-800">
                {step.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-vermilion-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Daily Study Focus Areas */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-sm dark:border-slate-800 dark:bg-navy-900/95 sm:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <BookOpen className="h-5 w-5 text-vermilion-500" />
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Current N4 Study Practice Pillars
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-navy-850 dark:text-slate-300">
              <Compass className="h-3.5 w-3.5 text-vermilion-500" />
              Currently progressing towards JLPT/NAT-TEST N4-level knowledge
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {JAPANESE_JOURNEY.practicePillars.map((pillar) => (
              <div
                key={pillar.label}
                className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-navy-850/70"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-vermilion-500" />
                  <h4 className="font-jp text-sm font-bold text-slate-900 dark:text-white">
                    {pillar.label}
                  </h4>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

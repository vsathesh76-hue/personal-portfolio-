import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export const EducationSection: React.FC = () => {
  return (
    <section
      id="education"
      className="border-t border-slate-200/70 bg-slate-100/60 py-20 dark:border-slate-800/70 dark:bg-navy-900/40 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Education"
          title="Academic Timeline"
          subtitle="Undergraduate engineering studies in Cybersecurity, affiliated with Anna University, Chennai."
        />

        <div className="relative mx-auto max-w-4xl pl-6 sm:pl-8">
          {/* Vertical timeline line */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2 top-2 w-0.5 bg-gradient-to-b from-blue-600 via-sky-400 to-slate-300 dark:to-slate-700 sm:left-3"
          />

          <div className="space-y-8">
            {EDUCATION_DATA.map((edu, index) => (
              <motion.article
                key={edu.institution}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-navy-900 sm:p-8"
              >
                {/* Node marker */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-8 flex h-5 w-5 items-center justify-center rounded-full border-4 border-slate-50 bg-blue-600 shadow dark:border-navy-950 dark:bg-sky-400 sm:-left-[29px]"
                />

                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-sky-400/10 dark:text-sky-300">
                      <GraduationCap className="h-3.5 w-3.5" />
                      {edu.currentStatus}
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-base font-semibold text-slate-700 dark:text-slate-200">
                      {edu.institution}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
                      <Building2 className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                      {edu.affiliation}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 font-mono text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-navy-850 dark:text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-blue-600 dark:text-sky-400" />
                    {edu.period}
                  </div>
                </div>

                {edu.academicPerformance && (
                  <div className="mt-6 rounded-xl border border-blue-200/80 bg-gradient-to-br from-blue-50 to-sky-50 p-4 dark:border-sky-500/20 dark:from-sky-400/10 dark:to-blue-500/5 sm:p-5">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-700 dark:text-sky-300">
                      Academic Performance
                    </p>
                    <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          {edu.academicPerformance.label}
                        </p>
                        <p className="mt-1 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                          {edu.academicPerformance.score}
                          <span className="ml-1 text-lg font-semibold text-slate-500 dark:text-slate-400">
                            / {edu.academicPerformance.scale}
                          </span>
                        </p>
                        <p className="mt-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                          {edu.academicPerformance.periodLabel}
                        </p>
                        <p className="text-sm text-slate-600 dark:text-slate-300">
                          {edu.academicPerformance.program}
                        </p>
                      </div>
                      <p className="rounded-full border border-blue-200 bg-white px-3.5 py-1.5 text-sm font-semibold text-blue-700 shadow-sm dark:border-sky-500/30 dark:bg-navy-900 dark:text-sky-300">
                        {edu.academicPerformance.display}
                      </p>
                    </div>
                  </div>
                )}

                <ul className="mt-6 space-y-2.5 border-t border-slate-200 pt-5 dark:border-slate-800">
                  {edu.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-sky-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

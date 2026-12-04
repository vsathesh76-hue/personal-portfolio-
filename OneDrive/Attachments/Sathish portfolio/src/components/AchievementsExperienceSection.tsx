import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Code, Compass, GitBranch, Languages, Mic, Users } from 'lucide-react';
import { EXPERIENCE_LEARNING_DATA } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const ACTIVITY_ICONS = [Code, Compass, GitBranch, Languages, Users, CheckCircle2];

const MILESTONE_HIGHLIGHTS = [
  {
    badge: 'Language Milestone',
    title: 'NAT-TEST 5Q (N5) Passed & MIRAI N5 Completion',
    note: 'Demonstrated commitment to Japanese language proficiency while pursuing engineering studies.',
  },
  {
    badge: 'Communication',
    title: 'Certified Champion – Level 1 Public Speaking',
    note: 'Practiced clear technical and non-technical communication.',
  },
  {
    badge: 'Skill Readiness',
    title: 'NPTEL Privacy & Security and TechX Madras 2026',
    note: 'Completed the NPTEL course on online social media privacy and took part in IEEE CS SYP TechX Madras 2026, including Nano Mentoring.',
  },
];

export const AchievementsExperienceSection: React.FC = () => {
  return (
    <section
      id="achievements"
      className="border-t border-slate-200/70 bg-slate-100/60 py-20 dark:border-slate-800/70 dark:bg-navy-900/40 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Achievements & Learning Experience"
          title="Continuous Growth Through Practice & Exploration"
          subtitle="As a second-year undergraduate student, I focus on authentic skill-building through academic learning, programming exercises, certifications, collaborative teamwork, and research curiosity—without fabricating internships or employment."
        />

        {/* Key Achievements Row */}
        <div className="mb-12 grid gap-5 md:grid-cols-3">
          {MILESTONE_HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="rounded-2xl border border-blue-500/20 bg-white p-6 shadow-sm dark:border-sky-400/20 dark:bg-navy-900"
            >
              <div className="flex items-center gap-2">
                <Mic className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-300">
                  {item.badge}
                </span>
              </div>
              <h3 className="mt-2.5 font-display text-lg font-bold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {item.note}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Experience & Learning Grid */}
        <h3 className="mb-5 font-display text-xl font-bold text-slate-900 dark:text-white">
          Active Learning &amp; Development Pillars
        </h3>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {EXPERIENCE_LEARNING_DATA.map((activity, idx) => {
            const Icon = ACTIVITY_ICONS[idx % ACTIVITY_ICONS.length];
            return (
              <motion.div
                key={activity.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-500/40 dark:border-slate-800 dark:bg-navy-900 dark:hover:border-sky-400/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:bg-sky-400/10 dark:text-sky-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-600 dark:bg-navy-850 dark:text-slate-300">
                    {activity.focusArea}
                  </span>
                </div>
                <h4 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {activity.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {activity.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

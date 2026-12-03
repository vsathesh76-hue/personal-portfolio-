import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Lightbulb, ShieldAlert } from 'lucide-react';
import { SKILLS_DATA, SkillCategory, SkillItem } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const CATEGORIES: SkillCategory[] = [
  'All',
  'Programming & Tools',
  'Security & Data',
  'Core Strengths',
];

const getCategoryIcon = (category: SkillItem['category']) => {
  switch (category) {
    case 'Programming & Tools':
      return Code2;
    case 'Security & Data':
      return Database;
    case 'Core Strengths':
      return Lightbulb;
    default:
      return ShieldAlert;
  }
};

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');

  const filteredSkills =
    selectedCategory === 'All'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="border-t border-slate-200/70 py-20 dark:border-slate-800/70 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Technical Skills"
            title="Core Competencies & Learning Stack"
            subtitle="Skills represented honestly by current academic focus and active practice—without inflated claims or fabricated experience years."
          />

          {/* Interactive Category Filter */}
          <div className="mb-12 flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/25 dark:bg-sky-500 dark:text-navy-950'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-blue-400 hover:text-blue-600 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-300 dark:hover:border-sky-400 dark:hover:text-sky-300'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill, idx) => {
            const Icon = getCategoryIcon(skill.category);
            return (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-md dark:border-slate-800 dark:bg-navy-900/90 dark:hover:border-sky-400/40"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:bg-sky-400/10 dark:text-sky-400">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-navy-850 dark:text-sky-300">
                      {skill.stage}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {skill.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {skill.description}
                  </p>
                </div>

                <div className="mt-5">
                  {/* Animated Learning Focus Indicator */}
                  <div className="mb-2 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                    <span>Current Stage</span>
                    <span className="font-mono font-medium text-slate-700 dark:text-slate-300">
                      {skill.stage}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-navy-850">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.progressVisual}%` }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.75, ease: 'easeOut', delay: idx * 0.05 }}
                      className="h-full rounded-full bg-gradient-to-r from-blue-600 to-sky-400"
                    />
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {skill.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-navy-850 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

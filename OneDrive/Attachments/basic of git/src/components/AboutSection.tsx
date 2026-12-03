import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Cpu, Globe2, Shield } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const FOCUS_PILLARS = [
  {
    icon: Shield,
    title: 'Cybersecurity Engineering',
    detail: 'Building strong technical and security-first foundations during my B.E. studies.',
  },
  {
    icon: Cpu,
    title: 'Programming & Data Analytics',
    detail: 'Practicing Java, SQL, Python learning, and AI concepts to structure meaningful solutions.',
  },
  {
    icon: Globe2,
    title: 'Weather & Climate Research',
    detail: 'Exploring rainfall patterns, meteorology, radar technology, and climate resilience.',
  },
  {
    icon: Compass,
    title: 'Cross-Cultural Learning',
    detail: 'Advancing in Japanese language proficiency while collaborating on student initiatives.',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="border-t border-slate-200/70 py-20 dark:border-slate-800/70 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Bridging Security, Analytics, and Environmental Curiosity"
          subtitle="A transparent overview of my academic focus, technical practice, and long-term interdisciplinary goals."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="space-y-5 lg:col-span-7"
          >
            <p className="text-lg font-medium leading-relaxed text-slate-800 dark:text-slate-100">
              {ABOUT_CONTENT.intro}
            </p>
            {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
              <p key={index} className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {paragraph}
              </p>
            ))}

            {/* Quick Facts Grid */}
            <div className="grid grid-cols-1 gap-3 pt-4 sm:grid-cols-2">
              {ABOUT_CONTENT.quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-navy-900/70"
                >
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {fact.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
          >
            {FOCUS_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-500/40 hover:shadow-md dark:border-slate-800 dark:bg-navy-900/80 dark:hover:border-sky-400/40"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:bg-sky-400/10 dark:text-sky-400">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

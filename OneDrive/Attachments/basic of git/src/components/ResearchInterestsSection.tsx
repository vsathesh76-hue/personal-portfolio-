import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Bot,
  CloudLightning,
  Code2,
  Compass,
  Languages,
  Radar,
  Rocket,
  Shield,
  SunSnow,
} from 'lucide-react';
import { RESEARCH_INTERESTS, ResearchInterestItem } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

type ClusterFilter = 'All' | ResearchInterestItem['cluster'];

const getInterestIcon = (id: string) => {
  switch (id) {
    case 'cybersecurity':
      return Shield;
    case 'java-dev':
      return Code2;
    case 'ai':
      return Bot;
    case 'data-analytics':
      return BarChart3;
    case 'weather-forecasting':
      return CloudLightning;
    case 'meteorology':
      return Compass;
    case 'climate-science':
      return SunSnow;
    case 'radar-systems':
      return Radar;
    case 'space-science':
      return Rocket;
    case 'japanese-culture':
      return Languages;
    default:
      return Compass;
  }
};

export const ResearchInterestsSection: React.FC = () => {
  const [cluster, setCluster] = useState<ClusterFilter>('All');
  const [selected, setSelected] = useState<ResearchInterestItem>(RESEARCH_INTERESTS[0]);

  const clusters: ClusterFilter[] = [
    'All',
    'Technology & Security',
    'Weather, Climate & Space',
    'Language & Culture',
  ];

  const items =
    cluster === 'All'
      ? RESEARCH_INTERESTS
      : RESEARCH_INTERESTS.filter((item) => item.cluster === cluster);

  return (
    <section
      id="research-interests"
      className="border-t border-slate-200/70 py-20 dark:border-slate-800/70 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Interests & Research Areas"
            title="Where Technology Meets Environmental Research"
            subtitle="Select any research area to explore how computing, cybersecurity, and data analytics connect with meteorology, radar systems, and climate science."
          />

          <div className="mb-12 flex flex-wrap gap-2">
            {clusters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCluster(item)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  cluster === item
                    ? 'bg-blue-600 text-white shadow-sm dark:bg-sky-500 dark:text-navy-950'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-blue-400 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-300 dark:hover:border-sky-400'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Interactive Grid of 10 Interests */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
            {items.map((item, idx) => {
              const Icon = getInterestIcon(item.id);
              const isSelected = selected.id === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: idx * 0.03 }}
                  onClick={() => setSelected(item)}
                  className={`flex items-center gap-3.5 rounded-2xl border p-4 text-left transition ${
                    isSelected
                      ? 'border-blue-600 bg-blue-600/10 shadow-sm dark:border-sky-400 dark:bg-sky-400/10'
                      : 'border-slate-200 bg-white hover:border-blue-400/60 dark:border-slate-800 dark:bg-navy-900 dark:hover:border-sky-400/40'
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      isSelected
                        ? 'bg-blue-600 text-white dark:bg-sky-400 dark:text-navy-950'
                        : 'bg-slate-100 text-blue-600 dark:bg-navy-850 dark:text-sky-400'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {item.cluster}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Interactive Detail Panel */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-navy-900 sm:p-8">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400">
                {selected.cluster}
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
                {selected.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                {selected.summary}
              </p>

              <div className="mt-6 rounded-xl border border-blue-500/20 bg-blue-500/5 p-4 dark:border-sky-400/20 dark:bg-sky-400/5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-300">
                  Interdisciplinary Connection
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {selected.connectionNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  jpAccent?: string;
  accentTone?: 'blue' | 'vermilion';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  jpAccent,
  accentTone = 'blue',
}) => {
  const pillClasses =
    accentTone === 'vermilion'
      ? 'border-vermilion-500/30 bg-vermilion-500/10 text-vermilion-600 dark:text-rose-300'
      : 'border-blue-500/25 bg-blue-500/10 text-blue-700 dark:border-sky-400/25 dark:bg-sky-400/10 dark:text-sky-300';

  const lineClasses =
    accentTone === 'vermilion'
      ? 'bg-vermilion-500'
      : 'bg-gradient-to-r from-blue-600 to-sky-400';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="mb-12 max-w-3xl"
    >
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <span
          className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider ${pillClasses}`}
        >
          {eyebrow}
        </span>
        {jpAccent && (
          <span className="font-jp text-xs font-medium tracking-widest text-slate-500 dark:text-slate-400">
            {jpAccent}
          </span>
        )}
      </div>

      <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
        {title}
      </h2>

      <div className={`mt-3 h-1 w-14 rounded-full ${lineClasses}`} />

      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

import React from 'react';
import { Github, Linkedin, Mail, Shield } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  return (
    <footer className="no-print border-t border-slate-200 bg-white py-12 dark:border-slate-800 dark:bg-navy-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-sky-400 dark:bg-navy-800">
                <Shield className="h-4 w-4" />
              </span>
              <span className="font-display text-base font-bold text-slate-900 dark:text-white">
                {PERSONAL_INFO.uppercaseName}
              </span>
            </div>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              {PERSONAL_INFO.roleTitle} • {PERSONAL_INFO.location}. Built with React, TypeScript,
              Tailwind CSS, and Framer Motion.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-xs font-medium text-slate-600 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-sky-300"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-sky-400 dark:hover:text-sky-300"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-sky-400 dark:hover:text-sky-300"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Send email"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-sky-400 dark:hover:text-sky-300"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6 text-center text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
          © {new Date().getFullYear()} {PERSONAL_INFO.name}. All content reflects verified personal
          details and honest academic progress.
        </div>
      </div>
    </footer>
  );
};

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Printer, X } from 'lucide-react';
import {
  ABOUT_CONTENT,
  CERTIFICATIONS_DATA,
  EDUCATION_DATA,
  PERSONAL_INFO,
  PROJECTS_DATA,
  SKILLS_DATA,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-navy-900"
          >
            {/* Modal Toolbar */}
            <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Resume Preview — {PERSONAL_INFO.name}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Generated from verified profile data (replaceable at public/resume/Sathesh_V_Resume.pdf)
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-500 dark:border-slate-700 dark:bg-navy-850 dark:text-slate-200"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print
                </button>
                <a
                  href={PERSONAL_INFO.resumePdfPath}
                  download={PERSONAL_INFO.resumeFileName}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-700"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download PDF
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-navy-800"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Printable Resume Sheet */}
            <div className="overflow-y-auto bg-slate-100 p-4 dark:bg-navy-950 sm:p-8">
              <div className="mx-auto max-w-3xl rounded-xl bg-white p-8 text-slate-900 shadow-sm sm:p-10">
                <div className="border-b border-slate-200 pb-4">
                  <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                    {PERSONAL_INFO.uppercaseName}
                  </h1>
                  <p className="mt-1 text-sm font-medium text-blue-700">
                    {PERSONAL_INFO.headline}
                  </p>
                  <p className="mt-2 text-xs text-slate-600">
                    {PERSONAL_INFO.location} • {PERSONAL_INFO.email} •{' '}
                    <span className="break-all">{PERSONAL_INFO.linkedin}</span> •{' '}
                    <span className="break-all">{PERSONAL_INFO.github}</span>
                  </p>
                </div>

                <div className="mt-5">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                    Profile Summary
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                    {ABOUT_CONTENT.intro} {ABOUT_CONTENT.paragraphs[1]}
                  </p>
                </div>

                <div className="mt-5">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                    Education
                  </h3>
                  {EDUCATION_DATA.map((edu) => (
                    <div key={edu.institution} className="mt-1.5">
                      <div className="flex flex-wrap justify-between text-xs font-semibold text-slate-900">
                        <span>{edu.degree} — {edu.institution}</span>
                        <span>{edu.period}</span>
                      </div>
                      <p className="text-xs text-slate-600">
                        {edu.affiliation} • {edu.currentStatus}
                      </p>
                      {edu.academicPerformance && (
                        <p className="text-xs font-medium text-slate-800">
                          {`${edu.academicPerformance.display} / ${edu.academicPerformance.scale}.00`}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-5">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                    Technical Skills &amp; Core Strengths
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                    {SKILLS_DATA.map((s) => `${s.name} (${s.stage})`).join(' • ')}
                  </p>
                </div>

                <div className="mt-5">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                    Japanese Language Journey
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                    NAT-TEST 5Q (N5) Passed • MIRAI Japanese N5 Level – Certificate of Completion •
                    Currently progressing toward JLPT/NAT-TEST N4-level knowledge (vocabulary, grammar,
                    kanji, reading, and listening).
                  </p>
                </div>

                <div className="mt-5">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                    Projects &amp; Research Concepts
                  </h3>
                  <ul className="mt-1.5 space-y-1.5">
                    {PROJECTS_DATA.map((p) => (
                      <li key={p.id} className="text-xs leading-relaxed text-slate-700">
                        <strong className="text-slate-900">{p.title}</strong> ({p.status}): {p.summary}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                    Certifications &amp; Achievements
                  </h3>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-slate-700">
                    {CERTIFICATIONS_DATA.map((c) => (
                      <li key={c.id}>
                        {c.title} ({c.statusBadge})
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

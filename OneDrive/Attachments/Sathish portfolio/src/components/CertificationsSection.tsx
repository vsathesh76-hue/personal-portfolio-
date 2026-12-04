import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ExternalLink, Eye, FileCheck2, Upload, X } from 'lucide-react';
import { CERTIFICATIONS_DATA, CertificationItem } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

type CertFilter = 'All' | CertificationItem['category'];

interface UploadedPreview {
  url: string;
  fileName: string;
  isPdf: boolean;
}

export const CertificationsSection: React.FC = () => {
  const [filter, setFilter] = useState<CertFilter>('All');
  const [localFiles, setLocalFiles] = useState<Record<string, UploadedPreview>>({});
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);

  const categories: CertFilter[] = [
    'All',
    'Language',
    'Technical & Security',
    'Career & Communication',
    'Events & Mentoring',
  ];

  const visibleCerts =
    filter === 'All'
      ? CERTIFICATIONS_DATA
      : CERTIFICATIONS_DATA.filter((c) => c.category === filter);

  const handleFileChange = (certId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    setLocalFiles((prev) => ({
      ...prev,
      [certId]: { url, fileName: file.name, isPdf },
    }));
  };

  const getActiveFileUrl = (cert: CertificationItem) => {
    if (localFiles[cert.id]) return localFiles[cert.id];
    if (cert.documentUrl) {
      const isPdf = cert.documentUrl.toLowerCase().endsWith('.pdf');
      return {
        url: cert.documentUrl,
        fileName: cert.documentUrl.split('/').pop() || 'certificate',
        isPdf,
      };
    }
    return null;
  };

  return (
    <section
      id="certifications"
      className="border-t border-slate-200/70 bg-slate-100/60 py-20 dark:border-slate-800/70 dark:bg-navy-900/40 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Certifications & Achievements"
            title="Verified Credentials & Upload Gallery"
            subtitle="Documented certifications and training milestones. Credential IDs, dates, and scores are intentionally left unstated unless verified—each card supports uploading a certificate image or PDF."
          />

          <div className="mb-12 flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    active
                      ? 'bg-blue-600 text-white shadow-sm dark:bg-sky-500 dark:text-navy-950'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-blue-400 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-300 dark:hover:border-sky-400'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCerts.map((cert, idx) => {
            const attached = getActiveFileUrl(cert);
            return (
              <motion.article
                key={cert.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-md dark:border-slate-800 dark:bg-navy-900"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:bg-sky-400/10 dark:text-sky-400">
                      <Award className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                      {cert.statusBadge}
                    </span>
                  </div>

                  <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {cert.category}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold leading-snug text-slate-900 dark:text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {cert.details}
                  </p>
                </div>

                {/* Certificate File Slot */}
                <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-slate-50/80 p-3.5 dark:border-slate-700 dark:bg-navy-850/70">
                  {attached ? (
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2">
                        <FileCheck2 className="h-4 w-4 shrink-0 text-emerald-500" />
                        <span className="truncate text-xs font-medium text-slate-700 dark:text-slate-200">
                          {attached.fileName}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveCert(cert)}
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-blue-600 px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-blue-700"
                      >
                        <Eye className="h-3 w-3" />
                        View
                      </button>
                    </div>
                  ) : (
                    <div>
                      <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                        {cert.verificationNote}
                      </p>
                      <label className="mt-2.5 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300">
                        <Upload className="h-3.5 w-3.5" />
                        Preview Image / PDF
                        <input
                          type="file"
                          accept="image/*,.pdf"
                          onChange={(e) => handleFileChange(cert.id, e)}
                          className="hidden"
                        />
                      </label>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
            onClick={() => setActiveCert(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-navy-900"
            >
              <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {activeCert.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Local / configured certificate preview
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  aria-label="Close certificate preview"
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-navy-800"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="max-h-[70vh] overflow-auto bg-slate-100 p-4 dark:bg-navy-950">
                {(() => {
                  const file = getActiveFileUrl(activeCert);
                  if (!file) return null;
                  if (file.isPdf) {
                    return (
                      <div className="space-y-3">
                        <iframe
                          src={file.url}
                          title={activeCert.title}
                          className="h-[55vh] w-full rounded-lg border border-slate-200 bg-white dark:border-slate-800"
                        />
                        <a
                          href={file.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline dark:text-sky-400"
                        >
                          Open PDF in new tab <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    );
                  }
                  return (
                    <img
                      src={file.url}
                      alt={activeCert.title}
                      className="mx-auto max-h-[60vh] rounded-lg object-contain shadow"
                    />
                  );
                })()}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

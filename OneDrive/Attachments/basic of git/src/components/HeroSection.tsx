import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  CloudRain,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-tech-grid pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      {/* Ambient radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl dark:bg-sky-500/10"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm backdrop-blur-sm dark:border-slate-700/80 dark:bg-navy-850/90 dark:text-slate-300">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
              <span>B.E. Cyber Security (2nd Year) • RMKCET, Anna University</span>
              <span className="hidden text-slate-400 sm:inline">|</span>
              <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                <MapPin className="h-3 w-3" />
                Chennai, India
              </span>
            </div>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
              {PERSONAL_INFO.uppercaseName}
            </h1>

            <p className="mt-2 font-display text-xl font-semibold text-blue-600 dark:text-sky-400 sm:text-2xl">
              {PERSONAL_INFO.roleTitle}
            </p>

            <p className="mt-4 font-mono text-sm font-medium tracking-wide text-slate-700 dark:text-slate-200 sm:text-base">
              &ldquo;{PERSONAL_INFO.tagline}&rdquo;
            </p>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              {PERSONAL_INFO.headline}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-navy-950"
              >
                About Me
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:bg-navy-850 dark:text-slate-100 dark:hover:border-sky-400 dark:hover:text-sky-300"
              >
                View Projects
              </a>

              <a
                href={PERSONAL_INFO.resumePdfPath}
                download={PERSONAL_INFO.resumeFileName}
                className="inline-flex items-center gap-2 rounded-xl border border-blue-500/30 bg-blue-500/10 px-5 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-500/20 dark:border-sky-400/30 dark:bg-sky-400/10 dark:text-sky-300 dark:hover:bg-sky-400/20"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="text-xs font-medium text-slate-500 underline decoration-slate-400/60 underline-offset-4 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-sky-300"
              >
                Preview Resume
              </button>
            </div>

            {/* Social & Contact Row */}
            <div className="mt-8 flex flex-wrap items-center gap-3 pt-2">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/80 px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-800 dark:bg-navy-850/80 dark:text-slate-300 dark:hover:border-sky-400 dark:hover:text-sky-300"
              >
                <Linkedin className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                LinkedIn
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/80 px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-800 dark:bg-navy-850/80 dark:text-slate-300 dark:hover:border-sky-400 dark:hover:text-sky-300"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/80 px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-800 dark:bg-navy-850/80 dark:text-slate-300 dark:hover:border-sky-400 dark:hover:text-sky-300"
              >
                <Mail className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                {PERSONAL_INFO.email}
              </a>
            </div>
          </motion.div>

          {/* Right Column: Profile Photo Area + Interdisciplinary Snapshot */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.12, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md rounded-2xl border border-slate-200/90 bg-white/90 p-6 shadow-xl backdrop-blur-md dark:border-slate-800 dark:bg-navy-900/90">
              {/* Top window chrome */}
              <div className="mb-5 flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                </div>
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  profile://sathesh-v
                </span>
              </div>

              {/* Profile Photograph Frame */}
              <div className="flex flex-col items-center text-center">
                <div className="relative rounded-full bg-gradient-to-tr from-blue-600 via-sky-400 to-blue-500 p-1 shadow-lg shadow-blue-600/15 dark:shadow-sky-500/15">
                  <div className="relative h-44 w-44 overflow-hidden rounded-full border-4 border-white bg-slate-100 dark:border-navy-900 dark:bg-navy-850">
                    {!imageError ? (
                      <>
                        <img
                          src={PERSONAL_INFO.profileImagePath}
                          alt="Sathesh V — Cybersecurity Engineering Student"
                          onError={() => setImageError(true)}
                          className="h-full w-full object-cover object-top"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-slate-900/10 dark:ring-white/10"
                        />
                      </>
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center p-4">
                        <span className="font-display text-4xl font-extrabold tracking-wider text-blue-600 dark:text-sky-400">
                          SV
                        </span>
                        <span className="mt-2 font-mono text-[10px] uppercase tracking-widest text-slate-500 dark:text-slate-400">
                          Photo Placeholder
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-3.5">
                  <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {PERSONAL_INFO.name}
                  </p>
                  <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    RMKCET • Anna University
                  </p>
                </div>
              </div>

              {/* Interdisciplinary Pillars */}
              <div className="mt-6 grid grid-cols-1 gap-2.5">
                <div className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-navy-850/70">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-blue-600 dark:text-sky-400" />
                  <div>
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">
                      Cybersecurity &amp; Java Foundations
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      B.E. Cyber Security • SQL &amp; Git Practice
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-navy-850/70">
                  <CloudRain className="h-5 w-5 shrink-0 text-blue-600 dark:text-sky-400" />
                  <div>
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">
                      Weather, Climate &amp; AI Research
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Chennai Rainfall, Radar &amp; Environmental Awareness
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-navy-850/70">
                  <Terminal className="h-5 w-5 shrink-0 text-vermilion-500" />
                  <div>
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">
                      Japanese Language Learner (<span className="font-jp">日本語</span>)
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      NAT-TEST 5Q (N5) Passed • Progressing to N4
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

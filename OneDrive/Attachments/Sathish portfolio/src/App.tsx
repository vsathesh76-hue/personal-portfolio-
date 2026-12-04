import React, { useEffect, useState } from 'react';
import { Navbar, ThemePalette } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { EducationSection } from './components/EducationSection';
import { SkillsSection } from './components/SkillsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { JapaneseJourneySection } from './components/JapaneseJourneySection';
import { ProjectsSection } from './components/ProjectsSection';
import { ResearchInterestsSection } from './components/ResearchInterestsSection';
import { AchievementsExperienceSection } from './components/AchievementsExperienceSection';
import { ContactSection } from './components/ContactSection';
import { ResumeModal } from './components/ResumeModal';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';

export const App: React.FC = () => {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem('sathesh-portfolio-theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  const [palette, setPalette] = useState<ThemePalette>(() => {
    if (typeof window === 'undefined') return 'emerald';
    const saved = window.localStorage.getItem('sathesh-portfolio-palette') as ThemePalette | null;
    if (saved === 'emerald' || saved === 'indigo' || saved === 'ocean' || saved === 'amber') {
      return saved;
    }
    return 'emerald';
  });

  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('sathesh-portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-palette', palette);
    window.localStorage.setItem('sathesh-portfolio-palette', palette);
  }, [palette]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen bg-[#F6F9FC] text-slate-900 transition-colors duration-300 dark:bg-navy-950 dark:text-slate-100">
      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        palette={palette}
        onChangePalette={setPalette}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main>
        <HeroSection onOpenResume={() => setResumeOpen(true)} />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <CertificationsSection />
        <JapaneseJourneySection />
        <ProjectsSection />
        <ResearchInterestsSection />
        <AchievementsExperienceSection />
        <ContactSection />
      </main>

      <Footer />
      <BackToTop />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
};

export default App;

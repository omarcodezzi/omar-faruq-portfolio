import { useEffect, useState } from 'react';
import { AmbientBackground } from './components/AmbientBackground';
import { ArchitectureSection } from './components/ArchitectureSection';
import { ContactAndFooterSection } from './components/ContactAndFooterSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PillarsAndWorkflowSection } from './components/PillarsAndWorkflowSection';
import { ResumeModal } from './components/ResumeModal';

export type ThemeMode = 'dark' | 'light';

export function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('portfolio-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="relative min-h-screen bg-[var(--obsidian)] text-[var(--text)] transition-colors duration-300">
      <AmbientBackground theme={theme} />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <HeroSection onOpenResume={() => setResumeOpen(true)} />
        <ExperienceSection />
        <ExpertiseSection />
        <ArchitectureSection />
        <PillarsAndWorkflowSection />
        <ContactAndFooterSection onOpenResume={() => setResumeOpen(true)} />
      </main>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export default App;

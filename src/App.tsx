import { useCallback, useEffect, useState } from 'react';
import { BackgroundAudio } from './components/BackgroundAudio';
import { GlobalParticleField } from './components/CanvasEffects';
import { IdBootPreloader } from './components/IdBootPreloader';
import { Navbar } from './components/Navbar';
import { PortfolioView } from './components/PortfolioView';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [activeView, setActiveView] = useState<'portfolio' | 'showcase'>('portfolio');
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [bootVisible, setBootVisible] = useState(true);
  const [bootRunKey, setBootRunKey] = useState(1);

  // Sync scroll progress bar
  useEffect(() => {
    const updateScroll = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;
      setScrollProgress(pct);
    };
    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();
    return () => window.removeEventListener('scroll', updateScroll);
  }, [activeView]);

  // Active section scroll spy on portfolio view
  useEffect(() => {
    if (activeView !== 'portfolio' || !('IntersectionObserver' in window)) return;
    const sections = document.querySelectorAll('main section[id]');
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            if (id) setActiveSection(id);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [activeView]);

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      if (activeView !== 'portfolio') {
        setActiveView('portfolio');
        setActiveSection(sectionId);
        window.setTimeout(() => {
          const el = document.getElementById(sectionId);
          el?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        setActiveSection(sectionId);
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [activeView],
  );

  const handleOpenShowcase = useCallback(() => {
    setActiveView('showcase');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleReplayBoot = useCallback(() => {
    setBootRunKey((k) => k + 1);
    setBootVisible(true);
  }, []);

  const handleDismissBoot = useCallback(() => {
    setBootVisible(false);
  }, []);

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body antialiased selection:bg-accent-purple selection:text-on-accent-purple overflow-x-hidden">
      <IdBootPreloader
        runKey={bootRunKey}
        visible={bootVisible}
        onDismiss={handleDismissBoot}
      />

      <GlobalParticleField />

      <Navbar
        activeView={activeView}
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onNavigateSection={handleNavigateSection}
        onOpenShowcase={handleOpenShowcase}
        onOpenResume={() => setResumeOpen(true)}
      />

      {activeView === 'portfolio' ? (
        <PortfolioView
          onOpenResume={() => setResumeOpen(true)}
          onReplayBoot={handleReplayBoot}
          onOpenShowcase={handleOpenShowcase}
        />
      ) : (
        <ProjectsShowcase onBackToPortfolio={(sec) => handleNavigateSection(sec || 'projects')} />
      )}

      {/* Footer */}
      <footer className="relative z-10 py-lg lg:py-xl px-md lg:px-xl border-t border-outline-variant bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-sm lg:gap-md text-center sm:text-left">
          <span className="font-body text-body-sm text-on-surface-variant">
            Designed &amp; Built by Pramod Madabhavi
          </span>
          <span className="font-label text-label-sm lg:text-label-md text-cyan">
            Building Intelligence. Creating What&apos;s Next.
          </span>
        </div>
      </footer>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <BackgroundAudio />
    </div>
  );
}

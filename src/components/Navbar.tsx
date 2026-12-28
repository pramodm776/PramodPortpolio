import { useState } from 'react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

interface NavbarProps {
  activeView: 'portfolio' | 'showcase';
  activeSection: string;
  scrollProgress: number;
  onNavigateSection: (sectionId: string) => void;
  onOpenShowcase: () => void;
  onOpenResume: () => void;
}

export function Navbar({
  activeView,
  activeSection,
  scrollProgress,
  onNavigateSection,
  onOpenShowcase,
  onOpenResume,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    if (id === 'projects' && activeView === 'showcase') {
      return;
    }
    onNavigateSection(id);
  };

  return (
    <>
      {/* Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-surface-container-lowest">
        <div
          id="scroll-progress"
          className="h-full bg-gradient-to-r from-accent-purple via-electric-blue to-cyan transition-transform duration-150 origin-left"
          style={{ width: `${(scrollProgress * 100).toFixed(1)}%` }}
        />
      </div>

      {/* Floating Navigation Bar */}
      <header
        id="navbar"
        className="fixed top-sm lg:top-md left-0 right-0 z-40 px-md lg:px-xl transition-colors duration-nav-transition ease-nav-transition"
      >
        <nav
          aria-label="Primary Navigation"
          className="max-w-7xl mx-auto flex items-center justify-between px-md lg:px-lg py-sm rounded-full bg-surface-container/85 backdrop-blur-md border border-outline"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-xs lg:gap-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan rounded-sm cursor-pointer shrink-0 whitespace-nowrap"
          >
            <span className="w-2 h-2 lg:w-2.5 lg:h-2.5 rounded-full bg-cyan" />
            <span className="font-headline text-title-md text-on-surface tracking-tight">
              {PROFILE.brand}
            </span>
          </button>

          <ul className="hidden lg:flex items-center gap-md">
            {NAV_LINKS.map((link) => {
              const isActive =
                activeView === 'showcase'
                  ? link.id === 'projects'
                  : activeSection === link.id;
              return (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(link.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`nav-link cursor-pointer font-body text-body-sm transition-colors duration-interactive-hover px-xs py-xs whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-cyan'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-xs lg:gap-sm shrink-0">
            {activeView === 'showcase' ? (
              <button
                type="button"
                onClick={() => handleLinkClick('home')}
                aria-label="Back to Portfolio"
                className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-high text-on-surface border border-outline cursor-pointer hover:border-cyan hover:text-cyan"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_back
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenShowcase}
                className="hidden sm:inline-flex lg:hidden items-center justify-center gap-xs px-md py-xs rounded-full bg-surface-container-high text-on-surface-variant border border-outline font-body text-label-md hover:border-accent-purple hover:text-on-surface cursor-pointer whitespace-nowrap shrink-0"
              >
                Showcase
              </button>
            )}

            <button
              id="nav-resume-btn"
              data-component-variant="secondary"
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center justify-center gap-xs px-md py-xs rounded-full bg-surface-container-high text-on-surface-container-high border border-outline font-body text-label-md lg:text-label-lg transition duration-interactive-hover ease-interactive-hover hover:border-cyan hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan cursor-pointer whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                description
              </span>
              <span>Resume</span>
            </button>

            <button
              id="mobile-menu-toggle"
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-high text-on-surface border border-outline transition duration-interactive-hover ease-interactive-hover hover:border-cyan hover:text-cyan cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {mobileOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </nav>

        {/* Mobile / Tablet Collapsible Menu */}
        {mobileOpen && (
          <div className="lg:hidden max-w-7xl mx-auto mt-sm p-md rounded-lg bg-surface-container/95 backdrop-blur-md border border-outline">
            <div className="grid grid-cols-2 gap-xs">
              {NAV_LINKS.map((link) => {
                const isActive =
                  activeView === 'showcase'
                    ? link.id === 'projects'
                    : activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleLinkClick(link.id)}
                    className={`cursor-pointer text-left px-md py-sm rounded-DEFAULT bg-surface-container-high font-body text-body-sm ${
                      isActive ? 'text-cyan' : 'text-on-surface-variant'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenShowcase();
                }}
                className="col-span-2 cursor-pointer text-center px-md py-sm rounded-DEFAULT bg-accent-purple-container border border-accent-purple/40 text-on-accent-purple-container font-label text-label-sm"
              >
                Open Full Projects Showcase →
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

import { useState } from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

type FilterKey = 'all' | 'rag' | 'agentic' | 'ml' | 'wip';

interface ProjectsShowcaseProps {
  onBackToPortfolio: (sectionId?: string) => void;
}

const FILTER_OPTIONS: { key: FilterKey; label: string; hoverClass: string }[] = [
  { key: 'all', label: 'All Projects', hoverClass: 'hover:border-cyan hover:text-cyan' },
  { key: 'rag', label: 'RAG & LLMs', hoverClass: 'hover:border-cyan hover:text-cyan' },
  {
    key: 'agentic',
    label: 'Agentic AI',
    hoverClass: 'hover:border-electric-blue hover:text-electric-blue',
  },
  { key: 'ml', label: 'Machine Learning', hoverClass: 'hover:border-cyan hover:text-cyan' },
  { key: 'wip', label: 'In Progress', hoverClass: 'hover:border-cyan hover:text-cyan' },
];

function accentStyles(accent: ProjectItem['accent']) {
  if (accent === 'magenta') {
    return {
      borderHover: 'hover:border-electric-blue',
      text: 'text-electric-blue',
      badgeBorder: 'border-electric-blue/50',
      dot: 'bg-electric-blue',
      chip: 'bg-electric-blue-container text-on-electric-blue-container',
      pipeFinal: 'bg-electric-blue-container text-on-electric-blue-container',
    };
  }
  if (accent === 'purple') {
    return {
      borderHover: 'hover:border-accent-purple',
      text: 'text-cyan',
      badgeBorder: 'border-cyan/50',
      dot: 'bg-cyan',
      chip: 'bg-cyan-container text-on-cyan-container',
      pipeFinal: 'bg-accent-purple-container text-on-accent-purple-container',
    };
  }
  return {
    borderHover: 'hover:border-cyan',
    text: 'text-cyan',
    badgeBorder: 'border-cyan/50',
    dot: 'bg-cyan',
    chip: 'bg-cyan-container text-on-cyan-container',
    pipeFinal: 'bg-cyan-container text-on-cyan-container',
  };
}

export function ProjectsShowcase({ onBackToPortfolio }: ProjectsShowcaseProps) {
  const [filter, setFilter] = useState<FilterKey>('all');

  const visibleProjects = PROJECTS.filter(
    (p) => filter === 'all' || p.category === filter,
  );

  return (
    <main
      id="showcase"
      className="relative z-10 min-h-screen lab-grid-bg pt-3xl pb-section px-md lg:px-xl"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-2xl pt-xl">
        {/* Showcase Hero Header & Category Filters */}
        <section className="flex flex-col gap-lg pb-xl border-b border-outline-variant">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-lg">
            <div className="flex flex-col gap-sm">
              <button
                type="button"
                onClick={() => onBackToPortfolio('projects')}
                className="self-start inline-flex items-center gap-xs font-label text-label-sm text-on-surface-variant hover:text-cyan transition-colors cursor-pointer mb-xs"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  arrow_back
                </span>
                <span>Back to Portfolio Overview</span>
              </button>
              <span className="font-label text-label-md text-cyan uppercase">
                SELECTED ENGINEERING // CASE STUDIES
              </span>
              <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-on-surface text-balance">
                Things I&apos;ve{' '}
                <span className="bg-gradient-to-r from-accent-purple via-electric-blue to-cyan bg-clip-text text-transparent">
                  Built.
                </span>
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
                Production-minded AI systems, retrieval-augmented pipelines, and predictive machine
                learning applications engineered from scratch.
              </p>
            </div>

            <div className="flex items-center gap-lg p-md rounded-lg bg-surface-container border border-outline shrink-0 self-start lg:self-auto">
              <div className="flex flex-col">
                <span className="font-display text-headline-md text-cyan tabular-nums">04</span>
                <span className="font-label text-label-sm text-on-surface-variant">Builds</span>
              </div>
              <div className="w-px h-8 bg-outline-variant" />
              <div className="flex flex-col">
                <span className="font-display text-headline-md text-electric-blue tabular-nums">
                  96.67%
                </span>
                <span className="font-label text-label-sm text-on-surface-variant">Peak Hit@5</span>
              </div>
            </div>
          </div>

          {/* Interactive Filter Controls */}
          <div
            className="flex flex-wrap items-center gap-sm"
            role="group"
            aria-label="Filter projects by domain"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = filter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(opt.key)}
                  className={`cursor-pointer inline-flex items-center gap-xs px-md py-xs rounded-full border font-label text-label-md transition duration-interactive-hover whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-accent-purple text-on-accent-purple border-accent-purple'
                      : `bg-surface-container-high text-on-surface border-outline ${opt.hoverClass}`
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Case Studies List */}
        {visibleProjects.map((project, idx) => {
          const st = accentStyles(project.accent);

          if (project.category === 'wip') {
            return (
              <TiltCard
                key={project.id}
                className="project-item project-3d-card group relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-xl p-lg lg:p-xl rounded-xl bg-surface-container-lowest/90 backdrop-blur-md border border-dashed border-outline hover:border-cyan/60"
              >
                <div className="zenz-glare pointer-events-none absolute inset-0 z-0" />
                <div className="relative z-10 lg:col-span-5 project-3d-media rounded-lg border border-dashed border-outline bg-surface-container/40 lab-grid-bg flex flex-col items-center justify-center p-xl min-h-48 text-center gap-sm">
                  <span
                    className="material-symbols-outlined text-display-lg text-cyan/80"
                    aria-hidden="true"
                  >
                    architecture
                  </span>
                  <span className="font-label text-label-md text-on-surface-variant">
                    In Development · Visual Preview Coming Soon
                  </span>
                </div>
                <div className="relative z-10 lg:col-span-7 flex flex-col justify-center gap-md">
                  <div className="flex flex-wrap items-center justify-between gap-sm">
                    <span className="font-label text-label-md text-on-surface-variant">
                      {project.showcaseKicker}
                    </span>
                    <span className="px-md py-xs rounded-full bg-cyan-container text-on-cyan-container border border-cyan/50 font-label text-label-sm">
                      {project.badgeText}
                    </span>
                  </div>
                  <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                    {project.showcaseTitle}
                  </h2>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {project.fullDescription}
                  </p>
                  <div className="flex flex-wrap items-center gap-sm">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-md py-xs rounded-full bg-surface-container border border-dashed border-outline font-label text-label-sm text-on-surface-variant"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            );
          }

          const reverseMedia = idx === 1;

          return (
            <TiltCard
              key={project.id}
              className={`project-item project-3d-card group relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-xl p-lg lg:p-xl rounded-xl bg-surface-container/90 backdrop-blur-md border border-outline ${st.borderHover}`}
            >
              <div className="zenz-glare pointer-events-none absolute inset-0 z-0" />

              <div
                className={`relative z-10 lg:col-span-6 flex flex-col gap-md ${
                  reverseMedia ? 'lg:order-2' : ''
                }`}
              >
                <div className="project-3d-media relative rounded-lg overflow-hidden border border-outline bg-surface-container-lowest">
                  {project.image && (
                    <img
                      src={project.image}
                      alt={project.imageAlt || project.title}
                      referrerPolicy="no-referrer"
                      className="w-full aspect-video object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  )}
                  <div
                    className={`project-3d-badge pointer-events-none absolute top-sm left-sm px-sm py-xs rounded-full bg-surface-container/85 backdrop-blur-md border ${st.badgeBorder} flex items-center gap-xs`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${st.dot} animate-pulse`} />
                    <span className={`font-label text-label-sm ${st.text} uppercase`}>
                      {project.mediaBadge}
                    </span>
                  </div>
                </div>

                {project.pipelineTitle && project.pipelineSteps && (
                  <div className="p-md rounded-lg bg-surface border border-outline flex flex-col gap-xs">
                    <span className={`font-label text-label-sm ${st.text} uppercase`}>
                      {project.pipelineTitle}
                    </span>
                    <div className="flex flex-wrap items-center gap-xs font-label text-label-sm text-on-surface-variant">
                      {project.pipelineSteps.map((step, sIdx) => (
                        <div key={step} className="inline-flex items-center gap-xs">
                          {sIdx > 0 && <span aria-hidden="true">→</span>}
                          <span
                            className={`px-sm py-xs rounded-sm ${
                              sIdx === project.pipelineSteps!.length - 1
                                ? st.pipeFinal
                                : 'bg-surface-container-high text-on-surface'
                            }`}
                          >
                            {step}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div
                className={`relative z-10 lg:col-span-6 flex flex-col justify-between gap-lg ${
                  reverseMedia ? 'lg:order-1' : ''
                }`}
              >
                <div className="flex flex-col gap-md">
                  <div className="flex flex-wrap items-center justify-between gap-sm">
                    <span className={`font-label text-label-md ${st.text}`}>
                      {project.showcaseKicker}
                    </span>
                    {project.badgeText && (
                      <span
                        className={`px-md py-xs rounded-full font-label text-label-sm tabular-nums ${st.chip}`}
                      >
                        {project.badgeText}
                      </span>
                    )}
                  </div>

                  <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface-container">
                    {project.showcaseTitle}
                  </h2>

                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {project.fullDescription}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-xs font-body text-body-sm text-on-surface-variant">
                    {project.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-xs">
                        <span className={`w-1.5 h-1.5 rounded-full ${st.dot} shrink-0`} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-xs pt-xs">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-sm py-xs rounded-full bg-surface-container-high border border-outline font-label text-label-sm text-on-surface"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <footer className="flex flex-wrap items-center gap-md pt-md border-t border-outline-variant">
                  {project.liveDemoHref && (
                    <a
                      href={project.liveDemoHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-component-variant="primary"
                      className="inline-flex items-center gap-xs px-lg py-sm rounded-DEFAULT bg-accent-purple text-on-accent-purple font-body text-label-lg transition duration-interactive-hover hover:bg-cyan hover:text-on-cyan"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        north_east
                      </span>
                      <span>Live Demo</span>
                    </a>
                  )}
                  {project.githubHref && (
                    <a
                      href={project.githubHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-component-variant="secondary"
                      className={`inline-flex items-center gap-xs px-lg py-sm rounded-DEFAULT bg-surface-container-high text-on-surface border border-outline font-body text-label-lg transition duration-interactive-hover ${
                        project.accent === 'magenta'
                          ? 'hover:border-electric-blue hover:text-electric-blue'
                          : 'hover:border-cyan hover:text-cyan'
                      }`}
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        code
                      </span>
                      <span>GitHub</span>
                    </a>
                  )}
                </footer>
              </div>
            </TiltCard>
          );
        })}
      </div>
    </main>
  );
}

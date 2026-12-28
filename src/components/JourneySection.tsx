import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { JOURNEY_MILESTONES, JOURNEY_STAGES } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

export function JourneySection() {
  const [activeJourneyId, setActiveJourneyId] = useState(9);
  const [expandedMobileIds, setExpandedMobileIds] = useState<number[]>([9]);

  const boardRef = useRef<HTMLDivElement>(null);
  const orbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [svgSize, setSvgSize] = useState({ w: 1000, h: 420 });
  const [trackPath, setTrackPath] = useState('');

  const activeJourney =
    JOURNEY_STAGES.find((s) => s.id === activeJourneyId) || JOURNEY_STAGES[8];

  const toggleMobileStage = (id: number) => {
    setActiveJourneyId(id);
    setExpandedMobileIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const measureTrack = useCallback(() => {
    const board = boardRef.current;
    if (!board) return;
    const bRect = board.getBoundingClientRect();
    if (bRect.width < 100) return;

    const pts: { x: number; y: number }[] = [];
    for (let i = 0; i < 10; i++) {
      const btn = orbRefs.current[i];
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      pts.push({
        x: r.left - bRect.left + r.width / 2,
        y: r.top - bRect.top + r.height / 2,
      });
    }

    setSvgSize({ w: bRect.width, h: bRect.height });

    // Row 1 wave: 01 -> 02 -> 03 -> 04 -> 05
    let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 0; i < 4; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const mx = (a.x + b.x) / 2;
      d += ` C ${mx.toFixed(1)} ${a.y.toFixed(1)}, ${mx.toFixed(1)} ${b.y.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
    }

    // Smooth S-curve wrap between Row 1 end (Stage 05) and Row 2 start (Stage 06)
    const p5 = pts[4];
    const p6 = pts[5];
    const midY = (p5.y + p6.y) / 2 + 28;
    const padX = Math.min(48, bRect.width * 0.04);
    d += ` C ${(p5.x + padX * 1.4).toFixed(1)} ${p5.y.toFixed(1)}, ${(p5.x + padX * 1.4).toFixed(1)} ${midY.toFixed(1)}, ${(bRect.width / 2).toFixed(1)} ${midY.toFixed(1)}`;
    d += ` C ${(p6.x - padX * 1.4).toFixed(1)} ${midY.toFixed(1)}, ${(p6.x - padX * 1.4).toFixed(1)} ${p6.y.toFixed(1)}, ${p6.x.toFixed(1)} ${p6.y.toFixed(1)}`;

    // Row 2 wave: 06 -> 07 -> 08 -> 09 -> 10
    for (let i = 5; i < 9; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const mx = (a.x + b.x) / 2;
      d += ` C ${mx.toFixed(1)} ${a.y.toFixed(1)}, ${mx.toFixed(1)} ${b.y.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
    }

    setTrackPath(d);
  }, []);

  useLayoutEffect(() => {
    measureTrack();
    const raf = window.requestAnimationFrame(measureTrack);
    return () => window.cancelAnimationFrame(raf);
  }, [measureTrack]);

  useEffect(() => {
    const board = boardRef.current;
    if (!board) return;
    const onResize = () => measureTrack();
    window.addEventListener('resize', onResize);

    let ro: ResizeObserver | undefined;
    if ('ResizeObserver' in window) {
      ro = new ResizeObserver(onResize);
      ro.observe(board);
    }

    return () => {
      window.removeEventListener('resize', onResize);
      ro?.disconnect();
    };
  }, [measureTrack]);

  const row1 = JOURNEY_STAGES.slice(0, 5);
  const row2 = JOURNEY_STAGES.slice(5, 10);

  return (
    <section
      id="learning-journey"
      className="py-3xl lg:py-section px-md lg:px-xl bg-surface-container/60 border-t border-outline-variant"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-md lg:gap-2xl">
        {/* Header + Status Legend */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-md lg:gap-lg">
          <div className="flex flex-col gap-xs lg:gap-sm max-w-[42rem]">
            <span className="font-label text-label-sm lg:text-label-md text-cyan uppercase">
              07 // ENGINEERING ROADMAP
            </span>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface-container">
              My Journey to AI Engineering
            </h2>
            <p className="font-body text-body-sm lg:text-body-lg text-on-surface-variant text-pretty">
              From writing my first lines of code to building intelligent AI-powered applications.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-xs lg:gap-sm">
            <span className="inline-flex items-center gap-xs px-sm lg:px-md py-xs rounded-full bg-surface border border-success/40 font-label text-label-sm text-success uppercase">
              <span className="w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full bg-success" />
              Existing Experience
            </span>
            <span className="inline-flex items-center gap-xs px-sm lg:px-md py-xs rounded-full bg-cyan-container border border-cyan/50 font-label text-label-sm text-on-cyan-container uppercase">
              <span className="w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full bg-cyan animate-pulse" />
              Currently Learning
            </span>
            <span className="inline-flex items-center gap-xs px-sm lg:px-md py-xs rounded-full bg-accent-purple-container border border-accent-purple/50 font-label text-label-sm text-on-accent-purple-container uppercase">
              <span className="w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full bg-accent-purple" />
              Future Learning
            </span>
          </div>
        </div>

        {/* MOBILE & TABLET: Vertical Connected 10-Stage Timeline (matches Stitch Mobile) */}
        <div className="lg:hidden relative p-md rounded-xl bg-surface/90 backdrop-blur-md border border-outline lab-grid-bg flex flex-col gap-md">
          <div
            aria-hidden="true"
            className="absolute left-[37px] top-8 bottom-8 w-0.5 bg-gradient-to-b from-success via-cyan to-accent-purple opacity-55"
          />

          {JOURNEY_STAGES.map((st) => {
            const expanded = expandedMobileIds.includes(st.id);
            const isStage9 = st.id === 9;
            const statusTextCls =
              st.id === 1 || st.id === 5 || st.id === 8
                ? 'text-success'
                : st.id === 3 || st.id === 9
                  ? 'text-cyan'
                  : st.id === 7
                    ? 'text-electric-blue'
                    : st.id === 4 || st.id === 10
                      ? 'text-on-accent-purple-container'
                      : '';
            const projBadgeCls =
              st.id === 7
                ? 'bg-electric-blue-container text-on-electric-blue-container'
                : st.id === 9
                  ? 'bg-cyan-container text-on-cyan-container'
                  : 'bg-success/15 text-success';

            return (
              <button
                key={st.id}
                type="button"
                aria-expanded={expanded}
                onClick={() => toggleMobileStage(st.id)}
                className="mobile-journey-card relative z-10 flex items-start gap-sm text-left cursor-pointer focus-visible:outline-none"
              >
                <div
                  className={`journey-node-3d ${st.orbClass} w-11 h-11 shrink-0 rounded-full flex items-center justify-center ${
                    isStage9 ? 'ring-2 ring-cyan/40' : ''
                  }`}
                  style={st.textColor ? { color: st.textColor } : undefined}
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {st.icon}
                  </span>
                </div>
                <div
                  className={`flex-1 p-sm rounded-lg bg-surface-container border ${st.borderClass} flex flex-col gap-1`}
                >
                  <span
                    className={`font-label text-[10px] uppercase ${statusTextCls}`}
                    style={st.textColor ? { color: st.textColor } : undefined}
                  >
                    {st.shortStatus}
                  </span>
                  <span className="font-headline text-title-md text-on-surface leading-snug">
                    {st.title}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {st.tech.join(', ')}
                  </span>
                  {st.projectBadge && (
                    <span
                      className={`self-start px-xs py-0.5 rounded font-label text-[10px] uppercase ${projBadgeCls}`}
                    >
                      {st.project || st.projectBadge}
                    </span>
                  )}
                  {expanded && (
                    <p className="font-body text-body-sm text-on-surface pt-1 border-t border-outline-variant mt-1">
                      {st.desc}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* MOBILE Bottom Status Panel */}
        <div className="lg:hidden p-md rounded-xl bg-surface-container-lowest/95 border border-cyan/40 flex flex-col gap-xs">
          <div className="flex items-center gap-xs">
            <span className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
            <span className="font-label text-label-sm text-cyan uppercase">
              CURRENTLY EXPLORING
            </span>
          </div>
          <span className="font-headline text-title-md text-on-surface">
            LangChain | Agentic AI | AI Agents
          </span>
          <p className="font-body text-body-sm text-on-surface-variant">
            Learning by building. Improving through experimentation. Preparing to engineer the next
            generation of intelligent systems.
          </p>
        </div>

        {/* DESKTOP: 3D Connected 10-Stage Curved Roadmap Board (matches Stitch Desktop) */}
        <div
          ref={boardRef}
          className="hidden lg:flex relative overflow-hidden p-xl rounded-xl bg-surface/90 backdrop-blur-md border border-outline lab-grid-bg flex-col gap-2xl"
        >
          {/* Live-Aligned Animated Curved SVG Timeline Track */}
          {trackPath && (
            <svg
              viewBox={`0 0 ${svgSize.w} ${svgSize.h}`}
              width={svgSize.w}
              height={svgSize.h}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full z-0"
            >
              <defs>
                <linearGradient id="journeyTrackGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#10B981" />
                  <stop offset="28%" stopColor="#38BDF8" />
                  <stop offset="55%" stopColor="#D4FF00" />
                  <stop offset="78%" stopColor="#FF3D8B" />
                  <stop offset="100%" stopColor="#B84DFF" />
                </linearGradient>
              </defs>
              <path
                d={trackPath}
                fill="none"
                stroke="rgba(184,77,255,0.16)"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <path
                d={trackPath}
                fill="none"
                stroke="url(#journeyTrackGrad)"
                strokeWidth="3.5"
                strokeLinecap="round"
                className="journey-path-flow"
              />
            </svg>
          )}

          {/* Row 1: Stage 01 -> Stage 05 */}
          <div className="relative z-10 grid grid-cols-5 gap-lg items-start">
            {row1.map((st, idx) => {
              const pressed = activeJourneyId === st.id;
              const badgeCls =
                st.id === 1 || st.id === 5
                  ? 'text-success'
                  : st.id === 3
                    ? 'text-cyan'
                    : st.id === 4
                      ? 'text-on-accent-purple-container'
                      : '';
              return (
                <div
                  key={st.id}
                  className={`flex flex-col items-center text-center gap-sm ${
                    st.offset ? 'translate-y-4' : ''
                  }`}
                >
                  <button
                    ref={(el) => {
                      orbRefs.current[idx] = el;
                    }}
                    type="button"
                    aria-pressed={pressed}
                    onMouseEnter={() => setActiveJourneyId(st.id)}
                    onFocus={() => setActiveJourneyId(st.id)}
                    onClick={() => setActiveJourneyId(st.id)}
                    className={`journey-stage-btn cursor-pointer journey-node-3d ${st.orbClass} w-16 h-16 rounded-full flex flex-col items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan`}
                    style={st.textColor ? { color: st.textColor } : undefined}
                  >
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      {st.icon}
                    </span>
                    <span className="font-label text-[10px] tracking-wider uppercase">
                      {String(st.id).padStart(2, '0')}
                    </span>
                  </button>
                  <div
                    className={`w-full px-sm py-xs rounded-lg bg-surface-container/95 border ${st.borderClass} flex flex-col gap-0.5`}
                  >
                    <span
                      className={`font-label text-[10px] uppercase ${badgeCls}`}
                      style={st.textColor ? { color: st.textColor } : undefined}
                    >
                      {st.shortStatus}
                    </span>
                    <span className="font-headline text-title-sm text-on-surface leading-snug">
                      {st.shortTitle}
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      {st.summary}
                    </span>
                    {st.projectBadge && (
                      <span className="mt-0.5 px-xs py-0.5 rounded bg-success/15 text-success font-label text-[10px] uppercase">
                        {st.projectBadge}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Row 2: Stage 06 -> Stage 10 */}
          <div className="relative z-10 grid grid-cols-5 gap-lg items-start pt-xl">
            {row2.map((st, idx) => {
              const pressed = activeJourneyId === st.id;
              const badgeCls =
                st.id === 7
                  ? 'text-electric-blue'
                  : st.id === 8
                    ? 'text-success'
                    : st.id === 9
                      ? 'text-cyan'
                      : st.id === 10
                        ? 'text-on-accent-purple-container'
                        : '';
              const projCls =
                st.id === 7
                  ? 'bg-electric-blue-container text-on-electric-blue-container'
                  : st.id === 8
                    ? 'bg-success/15 text-success'
                    : 'bg-cyan-container text-on-cyan-container';

              return (
                <div
                  key={st.id}
                  className={`flex flex-col items-center text-center gap-sm ${
                    st.offset ? 'translate-y-4' : ''
                  }`}
                >
                  <button
                    ref={(el) => {
                      orbRefs.current[idx + 5] = el;
                    }}
                    type="button"
                    aria-pressed={pressed}
                    onMouseEnter={() => setActiveJourneyId(st.id)}
                    onFocus={() => setActiveJourneyId(st.id)}
                    onClick={() => setActiveJourneyId(st.id)}
                    className={`journey-stage-btn cursor-pointer journey-node-3d ${st.orbClass} ${
                      st.id === 9 ? 'w-[72px] h-[72px] ring-4 ring-cyan/25' : 'w-16 h-16'
                    } rounded-full flex flex-col items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan`}
                    style={st.textColor ? { color: st.textColor } : undefined}
                  >
                    <span
                      className={`material-symbols-outlined ${
                        st.id === 9 ? 'text-headline-md' : 'text-title-lg'
                      }`}
                      aria-hidden="true"
                    >
                      {st.icon}
                    </span>
                    <span className="font-label text-[10px] tracking-wider uppercase">
                      {String(st.id).padStart(2, '0')}
                    </span>
                  </button>
                  <div
                    className={`w-full px-sm py-xs rounded-lg bg-surface-container/95 border ${st.borderClass} flex flex-col gap-0.5`}
                  >
                    <span
                      className={`font-label text-[10px] uppercase ${badgeCls}`}
                      style={st.textColor ? { color: st.textColor } : undefined}
                    >
                      {st.shortStatus}
                    </span>
                    <span className="font-headline text-title-sm text-on-surface leading-snug">
                      {st.shortTitle}
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      {st.summary}
                    </span>
                    {st.projectBadge && (
                      <span
                        className={`mt-0.5 px-xs py-0.5 rounded font-label text-[10px] uppercase ${projCls}`}
                      >
                        {st.projectBadge}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Stage Inspector Panel */}
          <TiltCard className="project-3d-card relative z-10 overflow-hidden p-lg rounded-xl bg-surface-container/95 border border-outline hover:border-cyan/60 flex flex-col gap-md">
            <div className="zenz-glare pointer-events-none absolute inset-0 z-0" />
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-md">
              <div className="flex flex-wrap items-center gap-sm">
                <span className="px-sm py-xs rounded-full bg-surface border border-outline font-label text-label-sm text-on-surface uppercase">
                  {activeJourney.stageLabel}
                </span>
                <span
                  className={`px-sm py-xs rounded-full border font-label text-label-sm uppercase ${
                    activeJourney.statusTone === 'success'
                      ? 'bg-surface border-success/40 text-success'
                      : activeJourney.statusTone === 'cyan'
                        ? 'bg-cyan-container border-cyan/50 text-on-cyan-container'
                        : 'bg-accent-purple-container border-accent-purple/50 text-on-accent-purple-container'
                  }`}
                >
                  {activeJourney.status}
                </span>
                <h3 className="font-headline text-headline-sm text-on-surface">
                  {activeJourney.title}
                </h3>
              </div>
              {activeJourney.project && (
                <div className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-surface border border-cyan/40">
                  <span
                    className="material-symbols-outlined text-body-md text-cyan"
                    aria-hidden="true"
                  >
                    deployed_code
                  </span>
                  <span className="font-label text-label-sm text-on-surface">
                    {activeJourney.project}
                  </span>
                </div>
              )}
            </div>

            <p className="relative z-10 font-body text-body-md text-on-surface-variant max-w-4xl">
              {activeJourney.desc}
            </p>

            <div className="relative z-10 flex flex-col gap-xs">
              <span className="font-label text-label-sm text-on-surface-variant uppercase">
                Technologies &amp; Concepts
              </span>
              <div className="flex flex-wrap gap-xs">
                {activeJourney.tech.map((t) => (
                  <span
                    key={t}
                    className="px-sm py-xs rounded-full bg-surface border border-outline font-label text-label-sm text-on-surface"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </TiltCard>

          {/* Project Milestones Strip */}
          <div className="relative z-10 grid grid-cols-4 gap-md">
            {JOURNEY_MILESTONES.map((jm) => {
              const borderCls =
                jm.tone === 'success'
                  ? 'border-success/35 hover:border-success'
                  : jm.tone === 'magenta'
                    ? 'border-electric-blue/35 hover:border-electric-blue'
                    : 'border-cyan/45 hover:border-cyan';
              const txtCls =
                jm.tone === 'success'
                  ? 'text-success'
                  : jm.tone === 'magenta'
                    ? 'text-electric-blue'
                    : 'text-cyan';

              return (
                <TiltCard
                  key={jm.title}
                  className={`project-3d-card relative overflow-hidden p-md rounded-lg bg-surface-container/90 border ${borderCls} flex flex-col gap-xs`}
                >
                  <div className="zenz-glare pointer-events-none absolute inset-0 z-0" />
                  <span className={`relative z-10 font-label text-label-sm uppercase ${txtCls}`}>
                    {jm.kicker}
                  </span>
                  <span className="relative z-10 font-headline text-title-md text-on-surface">
                    {jm.title}
                  </span>
                  <span className="relative z-10 font-body text-body-sm text-on-surface-variant">
                    {jm.sub}
                  </span>
                </TiltCard>
              );
            })}
          </div>

          {/* Bottom Status Panel */}
          <TiltCard className="project-3d-card relative z-10 overflow-hidden p-lg rounded-xl bg-surface-container-lowest/95 border border-cyan/40 hover:border-cyan flex flex-row items-center justify-between gap-md">
            <div className="zenz-glare pointer-events-none absolute inset-0 z-0" />
            <div className="relative z-10 flex flex-col gap-xs">
              <div className="flex items-center gap-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan animate-pulse" />
                <span className="font-label text-label-sm text-cyan uppercase tracking-wider">
                  CURRENTLY EXPLORING
                </span>
              </div>
              <span className="font-headline text-title-lg text-on-surface">
                LangChain | Agentic AI | AI Agents
              </span>
            </div>
            <p className="relative z-10 font-body text-body-md text-on-surface-variant max-w-[36rem] text-pretty">
              Learning by building. Improving through experimentation. Preparing to engineer the
              next generation of intelligent systems.
            </p>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

interface IdBootPreloaderProps {
  runKey: number;
  visible: boolean;
  onDismiss: () => void;
}

const SCAN_DURATION_MS = 3250;
const VERIFIED_HOLD_MS = 650;
const EXIT_DURATION_MS = 560;

const BOOT_PHASES = [
  { id: 'core', label: 'CORE', threshold: 25 },
  { id: 'identity', label: 'IDENTITY', threshold: 62 },
  { id: 'modules', label: 'MODULES', threshold: 95 },
] as const;

const BARCODE_WIDTHS = [2, 1, 3, 1, 2, 2, 1, 4, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 2];

function easedProgress(t: number): number {
  // Smooth organic ramp with a subtle biometric-scan pause around the middle
  const clamped = Math.max(0, Math.min(1, t));
  if (clamped < 0.35) {
    return 0.3 * Math.pow(clamped / 0.35, 0.9);
  }
  if (clamped < 0.65) {
    const mid = (clamped - 0.35) / 0.3;
    return 0.3 + 0.38 * (mid * mid * (3 - 2 * mid));
  }
  const tail = (clamped - 0.65) / 0.35;
  return 0.68 + 0.32 * (1 - Math.pow(1 - tail, 2.2));
}

export function IdBootPreloader({ runKey, visible, onDismiss }: IdBootPreloaderProps) {
  const [leaving, setLeaving] = useState(false);
  const [progress, setProgress] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const dismissedRef = useRef(false);

  useEffect(() => {
    if (!visible) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      onDismiss();
      return;
    }

    dismissedRef.current = false;
    setLeaving(false);
    setProgress(0);
    setTilt({ x: 0, y: 0 });

    let rafId = 0;
    let leaveTimer = 0;
    let hideTimer = 0;
    const startTime = performance.now();

    const triggerDismiss = (immediate?: boolean) => {
      if (dismissedRef.current) return;
      dismissedRef.current = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(leaveTimer);
      window.clearTimeout(hideTimer);
      setLeaving(true);
      hideTimer = window.setTimeout(onDismiss, immediate ? 320 : EXIT_DURATION_MS);
    };

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const linear = Math.min(1, elapsed / SCAN_DURATION_MS);
      const next = easedProgress(linear) * 100;
      setProgress(next);

      if (linear < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setProgress(100);
        leaveTimer = window.setTimeout(() => triggerDismiss(false), VERIFIED_HOLD_MS);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        triggerDismiss(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(leaveTimer);
      window.clearTimeout(hideTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [runKey, visible, onDismiss]);

  if (!visible) return null;

  const pct = Math.min(100, Math.round(progress));
  const verified = pct >= 100;

  const statusText = verified
    ? 'ACCESS GRANTED // WELCOME'
    : pct >= 78
      ? 'AUTHENTICATING CLEARANCE...'
      : pct >= 52
        ? 'LOADING RAG & AGENT MODULES...'
        : pct >= 24
          ? 'VERIFYING BIOMETRIC ID...'
          : 'INITIALIZING NEURAL LAB...';

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    setTilt({ x: -ny * 10, y: nx * 12 });
  };

  const handleSkip = () => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    setLeaving(true);
    window.setTimeout(onDismiss, 300);
  };

  return (
    <div
      id="id-boot-preloader"
      role="status"
      aria-live="polite"
      onPointerMove={handlePointerMove}
      className={`fixed inset-0 z-50 bg-surface/97 backdrop-blur-2xl lab-grid-bg flex flex-col items-center justify-center p-md sm:p-xl overflow-hidden transition-all duration-500 ease-out ${
        leaving ? 'id-boot-leaving' : 'opacity-100 scale-100'
      }`}
    >
      {/* Subtle CRT scanline & radial vignette layers */}
      <div className="id-boot-scanlines pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, transparent 18%, rgba(4, 4, 6, 0.72) 72%, rgba(4, 4, 6, 0.96) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Breathing ambient neon aurora behind the ID stage */}
      <div
        className="id-boot-aurora pointer-events-none absolute w-80 h-80 sm:w-[440px] sm:h-[440px] rounded-full bg-accent-purple/18 blur-3xl -translate-x-10 -translate-y-6"
        aria-hidden="true"
      />
      <div
        className="id-boot-aurora pointer-events-none absolute w-64 h-64 sm:w-[340px] sm:h-[340px] rounded-full bg-cyan/12 blur-3xl translate-x-16 translate-y-12"
        style={{ animationDelay: '-2.1s' }}
        aria-hidden="true"
      />
      <div
        className="id-boot-aurora pointer-events-none absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-electric-blue/12 blur-3xl -translate-x-24 translate-y-20"
        style={{ animationDelay: '-1.1s' }}
        aria-hidden="true"
      />

      {/* Minimalist HUD viewport frame */}
      <div className="pointer-events-none fixed inset-5 sm:inset-8 z-0" aria-hidden="true">
        <span className="absolute top-0 left-0 w-6 h-6 border-t border-l border-cyan/35" />
        <span className="absolute top-0 right-0 w-6 h-6 border-t border-r border-accent-purple/35" />
        <span className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-electric-blue/35" />
        <span className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-cyan/35" />
        <span className="hidden sm:inline-block absolute top-1 left-9 font-label text-[10px] tracking-[0.22em] text-on-surface-variant/60 uppercase">
          NEURAL LAB // HANDSHAKE v2.6
        </span>
        <span className="hidden sm:inline-block absolute bottom-1 right-9 font-label text-[10px] tracking-[0.22em] text-on-surface-variant/60 uppercase tabular-nums">
          {verified ? 'STATUS // VERIFIED' : `FRAME // ${String(pct).padStart(3, '0')}`}
        </span>
      </div>

      {/* Main 3D Stage */}
      <div
        className="relative z-10 flex flex-col items-center gap-lg sm:gap-xl"
        style={{ perspective: '1200px' }}
      >
        {/* Counter-rotating precision orbital rings framing the badge */}
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[58%] w-[330px] h-[330px] sm:w-[440px] sm:h-[440px] rounded-full border border-dashed border-accent-purple/30 id-boot-orbit-cw"
          aria-hidden="true"
        >
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-accent-purple shadow-[0_0_12px_rgba(184,77,255,0.85)]" />
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-electric-blue shadow-[0_0_10px_rgba(255,61,139,0.85)]" />
        </div>
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[58%] w-[280px] h-[280px] sm:w-[376px] sm:h-[376px] rounded-full border border-outline/80 border-t-cyan/55 border-r-electric-blue/35 id-boot-orbit-ccw"
          aria-hidden="true"
        >
          <span className="absolute top-1/2 -right-1 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-cyan shadow-[0_0_10px_rgba(212,255,0,0.85)]" />
        </div>

        {/* Interactive mouse-tilt wrapper */}
        <div
          className="transition-transform duration-200 ease-out"
          style={{
            transform: `rotateX(${tilt.x.toFixed(2)}deg) rotateY(${tilt.y.toFixed(2)}deg)`,
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Hanging ID Card Assembly */}
          <div
            key={runKey}
            className="id-boot-card-anim flex flex-col items-center"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Lanyard Strap */}
            <div className="w-10 h-12 sm:h-14 bg-gradient-to-b from-surface-container/20 via-surface-container-high to-surface-container-high border-x border-outline/90 rounded-t-sm flex justify-center relative overflow-hidden">
              <div className="w-px h-full bg-gradient-to-b from-transparent via-cyan/40 to-outline" />
            </div>

            {/* Metallic Clasp */}
            <div className="w-12 h-5 -mt-1 rounded-sm bg-surface-container-high border border-outline flex items-center justify-center z-20 shadow-md">
              <div
                className={`w-5 h-1 rounded-full transition-colors duration-300 ${
                  verified ? 'bg-cyan shadow-[0_0_8px_rgba(212,255,0,0.9)]' : 'bg-cyan/70'
                }`}
              />
            </div>

            {/* Badge Body */}
            <div
              className={`relative -mt-2 w-[292px] sm:w-[336px] rounded-xl bg-surface-container/95 backdrop-blur-xl border p-md sm:p-lg flex flex-col gap-md overflow-hidden transition-all duration-500 ${
                verified
                  ? 'border-cyan/80 id-boot-verified-ring'
                  : 'border-outline hover:border-cyan/45'
              }`}
              style={{
                boxShadow: verified
                  ? '0 32px 70px -14px rgba(7, 7, 10, 0.96), 0 0 48px -6px rgba(212, 255, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.16)'
                  : '0 32px 70px -14px rgba(7, 7, 10, 0.96), 0 0 42px -10px rgba(184, 77, 255, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.12)',
              }}
            >
              {/* Top accent hairline */}
              <div className="pointer-events-none absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent-purple via-electric-blue to-cyan" />

              {/* Holographic diagonal sheen */}
              <div
                className="id-boot-sheen pointer-events-none absolute -inset-y-12 w-24 bg-gradient-to-r from-transparent via-white/12 to-transparent z-20"
                aria-hidden="true"
              />

              {/* Laser scanner beam + soft trailing glow */}
              {!verified && (
                <div
                  className="id-boot-laser pointer-events-none absolute left-0 right-0 z-30"
                  aria-hidden="true"
                >
                  <div
                    className="h-[2px] w-full bg-gradient-to-r from-transparent via-cyan to-transparent"
                    style={{ boxShadow: '0 0 20px 3px rgba(212, 255, 0, 0.72)' }}
                  />
                  <div className="h-12 w-full bg-gradient-to-b from-cyan/18 via-accent-purple/8 to-transparent" />
                </div>
              )}

              {/* Verification flash veil */}
              <div
                className={`pointer-events-none absolute inset-0 bg-cyan/10 z-20 transition-opacity duration-500 ${
                  verified ? 'opacity-100' : 'opacity-0'
                }`}
                aria-hidden="true"
              />

              {/* Card slot cutout */}
              <div className="mx-auto w-12 h-2 rounded-full bg-surface-container-lowest border border-outline relative z-10" />

              {/* Badge Header Row */}
              <div className="relative z-10 flex items-center gap-md">
                <div
                  className={`relative w-14 h-16 sm:w-16 sm:h-[74px] shrink-0 rounded-md bg-surface-container-high border flex flex-col items-center justify-center gap-xs transition-colors duration-300 ${
                    verified ? 'border-cyan/75' : 'border-accent-purple/45'
                  }`}
                >
                  {/* Reticle corners on avatar frame */}
                  <span className="absolute -top-px -left-px w-2 h-2 border-t border-l border-cyan" />
                  <span className="absolute -top-px -right-px w-2 h-2 border-t border-r border-cyan" />
                  <span className="absolute -bottom-px -left-px w-2 h-2 border-b border-l border-cyan" />
                  <span className="absolute -bottom-px -right-px w-2 h-2 border-b border-r border-cyan" />

                  <span
                    className={`material-symbols-outlined text-title-lg transition-colors duration-300 ${
                      verified ? 'text-cyan' : 'text-on-accent-purple-container'
                    }`}
                    aria-hidden="true"
                  >
                    {verified ? 'verified_user' : 'fingerprint'}
                  </span>
                  <span className="font-label text-[10px] tracking-widest text-on-surface-variant">
                    PM
                  </span>
                </div>

                <div className="flex flex-col gap-xs min-w-0">
                  <span className="self-start inline-flex items-center gap-1.5 px-sm py-0.5 rounded-full bg-cyan-container/90 border border-cyan/40 font-label text-[10px] tracking-wider text-on-cyan-container uppercase">
                    <span
                      className={`w-1.5 h-1.5 rounded-full bg-cyan ${
                        verified ? '' : 'animate-pulse'
                      }`}
                    />
                    <span>AI Engineer</span>
                  </span>
                  <p className="font-display text-title-lg text-on-surface leading-tight">
                    {PROFILE.fullName}
                  </p>
                  <p className="font-label text-[11px] text-on-surface-variant truncate">
                    {PROFILE.shortInstitution} · CGPA {PROFILE.cgpa}
                  </p>
                </div>
              </div>

              <div className="relative z-10 border-t border-outline-variant" />

              {/* Verification Barcode & Status */}
              <div className="relative z-10 flex items-center justify-between gap-sm">
                <div className="flex flex-col gap-1 min-w-0">
                  <div className="flex items-end gap-[2px] h-5" aria-hidden="true">
                    {BARCODE_WIDTHS.map((w, i) => (
                      <span
                        key={i}
                        className={`h-full rounded-[1px] transition-colors duration-300 ${
                          i / BARCODE_WIDTHS.length <= progress / 100
                            ? 'bg-cyan/80'
                            : 'bg-outline'
                        }`}
                        style={{ width: `${w * 2}px` }}
                      />
                    ))}
                  </div>
                  <span className="font-label text-[10px] text-on-surface-variant truncate">
                    {PROFILE.githubHandle}
                  </span>
                </div>

                <span
                  className={`shrink-0 inline-flex items-center gap-1 px-sm py-xs rounded-full border font-label text-[10px] tracking-wider transition-all duration-300 ${
                    verified
                      ? 'bg-cyan-container border-cyan/70 text-on-cyan-container shadow-[0_0_14px_rgba(212,255,0,0.3)]'
                      : 'bg-accent-purple-container border-accent-purple/45 text-on-accent-purple-container'
                  }`}
                >
                  {verified && (
                    <span className="material-symbols-outlined text-[12px]" aria-hidden="true">
                      check
                    </span>
                  )}
                  <span>{verified ? 'VERIFIED' : 'SCANNING'}</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Telemetry & Phase Steps */}
        <div className="w-[292px] sm:w-[336px] flex flex-col gap-sm items-center">
          <div className="w-full flex items-center justify-between gap-sm font-label text-label-sm">
            <span
              className={`tracking-wider uppercase truncate transition-colors duration-300 ${
                verified ? 'text-cyan' : 'text-on-surface'
              }`}
            >
              {statusText}
            </span>
            <span className="text-cyan tabular-nums shrink-0 font-bold">
              {String(pct).padStart(2, '0')}%
            </span>
          </div>

          {/* Glowing Progress Track */}
          <div className="relative w-full h-1.5 rounded-full bg-surface-container-high border border-outline overflow-visible">
            <div
              className="h-full rounded-full bg-gradient-to-r from-accent-purple via-electric-blue to-cyan transition-[width] duration-75 ease-linear relative"
              style={{ width: `${progress}%` }}
            >
              <span
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-2.5 h-2.5 rounded-full bg-cyan shadow-[0_0_12px_2px_rgba(212,255,0,0.9)]"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Compact Boot Phase Indicators */}
          <div className="w-full flex items-center justify-between pt-0.5">
            {BOOT_PHASES.map((phase) => {
              const done = pct >= phase.threshold;
              return (
                <div
                  key={phase.id}
                  className="inline-flex items-center gap-1 font-label text-[10px] tracking-widest uppercase"
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                      done
                        ? 'bg-cyan shadow-[0_0_8px_rgba(212,255,0,0.85)]'
                        : 'bg-outline'
                    }`}
                  />
                  <span
                    className={`transition-colors duration-300 ${
                      done ? 'text-on-surface' : 'text-on-surface-variant/60'
                    }`}
                  >
                    {phase.label}
                  </span>
                </div>
              );
            })}
          </div>

          <button
            id="id-boot-skip"
            type="button"
            onClick={handleSkip}
            className="zenz-btn-secondary mt-xs px-md py-xs rounded-full bg-surface-container-high/90 border border-outline font-label text-label-sm text-on-surface-variant hover:text-cyan hover:border-cyan transition-colors duration-200 cursor-pointer"
          >
            Skip Intro [ESC]
          </button>
        </div>
      </div>
    </div>
  );
}

import React, { useRef, useState } from 'react';
import {
  CERTIFICATIONS,
  EDU_LEVELS,
  EXPERIENCE_MILESTONES,
  PROFILE,
  PROJECTS,
} from '../data/portfolioData';
import {
  AboutBgCanvas,
  AboutTesseractCanvas,
  NeuralCoreCanvas,
  NeuralNetworkBgCanvas,
} from './CanvasEffects';
import { FloatingTechSymbols } from './FloatingTechSymbols';
import { JourneySection } from './JourneySection';
import { SkillGalaxy } from './SkillGalaxy';
import { TiltCard } from './TiltCard';

type ProjectFilter = 'all' | 'rag' | 'agentic' | 'ml' | 'wip';

interface PortfolioViewProps {
  onOpenResume: () => void;
  onReplayBoot: () => void;
  onOpenShowcase: () => void;
}

export function PortfolioView({
  onOpenResume,
  onReplayBoot,
  onOpenShowcase,
}: PortfolioViewProps) {
  // Hero parallax & badge tilt refs
  const heroSectionRef = useRef<HTMLElement>(null);
  const heroStageRef = useRef<HTMLDivElement>(null);
  const heroBadgeRef = useRef<HTMLDivElement>(null);
  const heroTargetTiltRef = useRef({ x: 0, y: 0 });
  const [heroMouseOffset, setHeroMouseOffset] = useState({ x: 0, y: 0 });

  // Section refs for canvas backgrounds
  const aboutSectionRef = useRef<HTMLElement>(null);
  const projectsSectionRef = useRef<HTMLElement>(null);
  const contactSectionRef = useRef<HTMLElement>(null);

  // Interactive states
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>('all');
  const [activeEduLevel, setActiveEduLevel] = useState('3');
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [formFeedback, setFormFeedback] = useState('');
  const [fallbackMailto, setFallbackMailto] = useState('');
  const [fallbackGmail, setFallbackGmail] = useState('');

  const activeEdu =
    EDU_LEVELS.find((l) => l.level === activeEduLevel) || EDU_LEVELS[2];

  const earningsIQ = PROJECTS[0];
  const skillPath = PROJECTS[1];
  const forestFire = PROJECTS[2];
  const gourmet = PROJECTS[3];

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const sec = heroSectionRef.current;
    if (!sec) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const rect = sec.getBoundingClientRect();
    setHeroMouseOffset({
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    });
  };

  const handleHeroPointerLeave = () => {
    setHeroMouseOffset({ x: 0, y: 0 });
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const stage = heroStageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    heroTargetTiltRef.current = { x: ny * 0.45, y: nx * 0.55 };
    if (
      heroBadgeRef.current &&
      !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      heroBadgeRef.current.style.transform = `rotateY(${(-8 + nx * 12).toFixed(2)}deg) rotateX(${(4 - ny * 10).toFixed(2)}deg) rotateZ(-2deg)`;
    }
  };

  const handleStagePointerLeave = () => {
    heroTargetTiltRef.current = { x: 0, y: 0 };
    if (heroBadgeRef.current) {
      heroBadgeRef.current.style.transform = 'rotateY(-8deg) rotateX(4deg) rotateZ(-2deg)';
    }
  };

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();
    const honey = String(data.get('_honey') || '').trim();

    if (honey) return;
    if (!name || !email || !message) {
      setFormStatus('error');
      setFormFeedback('[400] Please fill in your name, email, and message.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Message from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    const mailtoHref = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}&su=${subject}&body=${body}`;
    setFallbackMailto(mailtoHref);
    setFallbackGmail(gmailHref);

    setFormStatus('sending');
    setFormFeedback('');

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 8000);

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio Inquiry from ${name}`,
          _replyto: email,
          _url: window.location.href,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const payload = (await res.json().catch(() => null)) as {
        success?: string | boolean;
        message?: string;
      } | null;

      const msg = payload?.message || '';
      const isActivation = /activat/i.test(msg);

      if (isActivation) {
        setFormStatus('sent');
        setFormFeedback(
          `[ACTION NEEDED] FormSubmit sent a one-time "Activate Form" email to ${PROFILE.email} (check Spam / Promotions). Click that link once so all future messages arrive automatically.`,
        );
        form.reset();
      } else if (res.ok && (payload?.success === true || payload?.success === 'true')) {
        setFormStatus('sent');
        setFormFeedback(`[200 OK] Message sent to ${PROFILE.email}. Thank you for reaching out!`);
        form.reset();
      } else {
        setFormStatus('error');
        setFormFeedback(
          msg
            ? `[ERR] ${msg}`
            : '[ERR] Auto-send failed. Click Open in Gmail or Email App below to send your message instantly.',
        );
      }
    } catch (err) {
      const timedOut = err instanceof DOMException && err.name === 'AbortError';
      setFormStatus('error');
      setFormFeedback(
        timedOut
          ? '[TIMEOUT] Auto-send took too long. Click Open in Gmail or Email App below to send your message instantly.'
          : '[ERR] Auto-send was blocked by the browser or network. Click Open in Gmail or Email App below to send instantly.',
      );
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  return (
    <main className="relative z-10">
      {/* 3. HERO SECTION */}
      <section
        id="home"
        ref={heroSectionRef}
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={handleHeroPointerLeave}
        className="relative min-h-screen lab-grid-bg pt-3xl pb-2xl px-md lg:px-xl flex items-center overflow-hidden"
      >
        <FloatingTechSymbols mouseOffset={heroMouseOffset} />

        <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-xl lg:gap-2xl items-center pt-xl pointer-events-none">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col gap-md lg:gap-lg pointer-events-auto">
            <div className="flex flex-wrap items-center gap-sm lg:gap-md">
              <span className="font-label text-label-sm lg:text-label-md text-cyan tracking-widest uppercase">
                HELLO, I&apos;M PRAMOD MADABHAVI
              </span>
              <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-cyan-container text-on-cyan-container border border-cyan/40 font-label text-label-sm">
                <span className="w-2 h-2 rounded-full bg-cyan" />
                <span>Open to AI/ML Opportunities</span>
              </span>
            </div>

            <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-on-surface text-balance">
              Building{' '}
              <span className="bg-gradient-to-r from-accent-purple via-electric-blue to-cyan bg-clip-text text-transparent">
                Intelligence.
              </span>
              <br />
              Creating{' '}
              <span className="bg-gradient-to-r from-electric-blue to-cyan bg-clip-text text-transparent">
                What&apos;s Next.
              </span>
            </h1>

            <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant max-w-prose text-pretty">
              I&apos;m an aspiring AI Engineer passionate about building intelligent applications
              using Machine Learning, LLMs, RAG, and emerging Agentic AI technologies.
            </p>

            <p className="font-label text-label-sm lg:text-label-md text-on-surface">
              Computer Science Engineering Student | AI/ML Developer | Problem Solver
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-sm sm:gap-md pt-xs">
              <a
                href="#projects"
                data-component-variant="primary"
                className="inline-flex items-center justify-center gap-sm px-lg py-sm rounded-DEFAULT bg-accent-purple text-on-accent-purple font-body text-label-lg transition duration-interactive-hover ease-interactive-hover hover:bg-cyan hover:text-on-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
              >
                <span>Explore My Work</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_downward
                </span>
              </a>

              <button
                id="hero-resume-btn"
                data-component-variant="secondary"
                type="button"
                onClick={onOpenResume}
                className="cursor-pointer inline-flex items-center justify-center gap-sm px-lg py-sm rounded-DEFAULT bg-surface-container-high text-on-surface-container-high border border-outline font-body text-label-lg transition duration-interactive-hover ease-interactive-hover hover:border-accent-purple hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-purple"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  download
                </span>
                <span>Download Resume</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between sm:justify-start gap-lg pt-sm">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-xs font-label text-label-sm lg:text-label-md text-on-surface-variant transition-colors duration-interactive-hover hover:text-cyan"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  code
                </span>
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-xs font-label text-label-sm lg:text-label-md text-on-surface-variant transition-colors duration-interactive-hover hover:text-electric-blue"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  hub
                </span>
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-xs font-label text-label-sm lg:text-label-md text-on-surface-variant transition-colors duration-interactive-hover hover:text-on-surface"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  mail
                </span>
                <span>Email</span>
              </a>
            </div>
          </div>

          {/* Right Column: Standalone 3D Hanging AI Identity Badge */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div
              id="hero-3d-stage"
              ref={heroStageRef}
              onPointerMove={handleStagePointerMove}
              onPointerLeave={handleStagePointerLeave}
              className="relative w-full min-h-[420px] lg:min-h-[500px] flex items-center justify-center"
              style={{ perspective: '1100px' }}
            >
              <NeuralCoreCanvas
                stageRef={heroStageRef}
                targetTiltRef={heroTargetTiltRef}
              />

              {/* Orbital Ring Backdrop */}
              <div className="pointer-events-none absolute w-64 h-64 lg:w-80 lg:h-80 rounded-full border-2 border-accent-purple/30 border-t-cyan/60 border-r-electric-blue/40" />

              {/* 3D Hanging ID Badge Assembly */}
              <div
                id="hero-3d-badge"
                ref={heroBadgeRef}
                className="pointer-events-auto relative z-10 flex flex-col items-center transition-transform duration-interactive-hover ease-interactive-hover will-change-transform"
                style={{
                  transform: 'rotateY(-8deg) rotateX(4deg) rotateZ(-2deg)',
                  transformStyle: 'preserve-3d',
                }}
              >
                <div className="w-8 lg:w-10 h-10 lg:h-14 bg-surface-container-high border-x border-t border-outline rounded-t-sm flex justify-center">
                  <div className="w-px h-full bg-outline" />
                </div>
                <div className="w-10 lg:w-12 h-4 lg:h-5 -mt-1 rounded-sm bg-surface-container-high border border-outline flex items-center justify-center z-20">
                  <div className="w-4 lg:w-5 h-1 rounded-full bg-on-surface-variant/60" />
                </div>

                <div
                  className="relative -mt-2 w-72 lg:w-80 rounded-xl bg-surface-container/95 backdrop-blur-md border border-outline p-md lg:p-lg flex flex-col gap-sm lg:gap-md"
                  style={{
                    boxShadow:
                      '0 28px 60px -15px rgba(7, 7, 10, 0.9), 0 0 32px -8px rgba(184, 77, 255, 0.28)',
                  }}
                >
                  <div className="mx-auto w-10 lg:w-12 h-1.5 lg:h-2 rounded-full bg-surface-container-lowest border border-outline" />

                  <div className="flex items-center gap-sm lg:gap-md">
                    <div className="w-14 h-16 lg:w-16 lg:h-20 shrink-0 rounded-md bg-surface-container-high border border-outline flex flex-col items-center justify-center gap-xs">
                      <span
                        className="material-symbols-outlined text-title-md lg:text-title-lg text-on-surface-variant"
                        aria-hidden="true"
                      >
                        person
                      </span>
                      <span className="font-label text-label-sm text-cyan">PM</span>
                    </div>
                    <div className="flex flex-col gap-xs min-w-0">
                      <span className="self-start px-sm py-xs rounded-full bg-cyan-container border border-cyan/40 font-label text-label-sm text-on-cyan-container">
                        AI Developer
                      </span>
                      <h2 className="font-display text-title-md lg:text-title-lg text-on-surface leading-tight">
                        {PROFILE.fullName}
                      </h2>
                      <p className="font-body text-body-sm text-on-surface-variant leading-snug">
                        {PROFILE.degree}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-outline-variant" />

                  <div className="flex flex-col gap-xs">
                    <div className="flex items-center justify-between gap-sm">
                      <span className="font-label text-label-sm text-on-surface-variant">
                        Institution
                      </span>
                      <span className="font-body text-body-sm text-on-surface text-right">
                        {PROFILE.institution}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-sm">
                      <span className="font-label text-label-sm text-on-surface-variant">
                        Cohort
                      </span>
                      <span className="font-label text-label-sm text-on-surface tabular-nums">
                        {PROFILE.cohort}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-sm">
                      <span className="font-label text-label-sm text-on-surface-variant">
                        Academic Standing
                      </span>
                      <span className="font-label text-label-sm text-cyan tabular-nums">
                        CGPA {PROFILE.cgpa}
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-outline-variant" />

                  <div className="flex items-center justify-between gap-md">
                    <div className="flex flex-col gap-xs min-w-0">
                      <span className="font-label text-label-sm text-on-surface-variant">
                        GitHub Profile
                      </span>
                      <span className="font-label text-label-sm text-on-surface truncate">
                        {PROFILE.githubHandle}
                      </span>
                    </div>
                    <div
                      className="w-10 h-10 lg:w-12 lg:h-12 shrink-0 rounded-sm bg-on-surface p-1 flex items-center justify-center"
                      aria-label="GitHub QR Code"
                    >
                      <svg viewBox="0 0 21 21" className="w-full h-full fill-surface" aria-hidden="true">
                        <rect x="0" y="0" width="7" height="7" />
                        <rect x="1" y="1" width="5" height="5" fill="#FAFAFA" />
                        <rect x="2" y="2" width="3" height="3" />
                        <rect x="14" y="0" width="7" height="7" />
                        <rect x="15" y="1" width="5" height="5" fill="#FAFAFA" />
                        <rect x="16" y="2" width="3" height="3" />
                        <rect x="0" y="14" width="7" height="7" />
                        <rect x="1" y="15" width="5" height="5" fill="#FAFAFA" />
                        <rect x="2" y="16" width="3" height="3" />
                        <rect x="9" y="1" width="2" height="2" />
                        <rect x="11" y="3" width="2" height="2" />
                        <rect x="8" y="5" width="3" height="2" />
                        <rect x="1" y="9" width="2" height="2" />
                        <rect x="5" y="8" width="2" height="3" />
                        <rect x="9" y="9" width="3" height="3" />
                        <rect x="14" y="9" width="2" height="2" />
                        <rect x="18" y="10" width="3" height="2" />
                        <rect x="13" y="13" width="2" height="2" />
                        <rect x="9" y="15" width="2" height="2" />
                        <rect x="12" y="17" width="3" height="2" />
                        <rect x="17" y="15" width="4" height="2" />
                        <rect x="15" y="19" width="2" height="2" />
                        <rect x="19" y="18" width="2" height="3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <button
                id="replay-id-boot"
                type="button"
                onClick={onReplayBoot}
                className="zenz-btn-secondary cursor-pointer pointer-events-auto absolute bottom-0 lg:bottom-2 z-20 inline-flex items-center gap-xs px-md py-xs rounded-full bg-surface-container/90 backdrop-blur-md border border-outline font-label text-label-sm text-on-surface-variant hover:text-cyan hover:border-cyan transition-colors duration-200"
              >
                <span className="material-symbols-outlined text-body-md text-cyan" aria-hidden="true">
                  qr_code_scanner
                </span>
                <span>Replay ID Scan</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ABOUT ME */}
      <section
        id="about"
        ref={aboutSectionRef}
        className="relative overflow-hidden py-3xl lg:py-section px-md lg:px-xl border-t border-outline-variant"
      >
        <AboutBgCanvas containerRef={aboutSectionRef} />
        <div
          className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-surface/75 via-surface/45 to-surface/75"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-xl lg:gap-2xl">
          <div className="flex flex-col gap-xs lg:gap-sm">
            <span className="font-label text-label-sm lg:text-label-md text-cyan uppercase">
              01 // ABOUT
            </span>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface">
              Behind the Code.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl lg:gap-2xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-lg">
              <TiltCard
                className="about-code-3d group relative overflow-hidden rounded-xl bg-surface-container/95 backdrop-blur-md border border-outline"
                style={{ perspective: '1100px' }}
              >
                <div className="zenz-glare pointer-events-none absolute inset-0 z-20" />

                <div className="relative z-10 flex items-center justify-between px-md lg:px-lg py-sm border-b border-outline-variant bg-surface-container-high/90">
                  <div className="flex items-center gap-xs">
                    <span className="w-2.5 h-2.5 rounded-full bg-electric-blue" />
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan" />
                    <span className="w-2.5 h-2.5 rounded-full bg-accent-purple" />
                    <span className="ml-xs lg:ml-sm font-label text-label-sm text-on-surface-variant">
                      pramod_madabhavi.py
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-cyan-container border border-cyan/40 font-label text-label-sm text-on-cyan-container">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
                    <span>ZENZ // 3D</span>
                  </span>
                </div>

                <div className="about-code-inner relative z-10 p-md lg:p-lg font-label text-label-md lg:text-body-sm leading-relaxed overflow-x-auto">
                  <div className="flex gap-md">
                    <div
                      className="hidden sm:block select-none text-right text-on-surface-variant/50 pr-sm border-r border-outline-variant tabular-nums"
                      aria-hidden="true"
                    >
                      {['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'].map(
                        (ln) => (
                          <div key={ln}>{ln}</div>
                        ),
                      )}
                    </div>
                    <pre className="m-0 font-label text-label-md lg:text-body-sm text-on-surface whitespace-pre-wrap">
                      <span className="text-on-surface-variant">
                        # 01 // IDENTITY &amp; ENGINEERING MANIFESTO
                      </span>
                      {'\n'}
                      <span className="text-electric-blue">class</span>{' '}
                      <span className="text-cyan font-bold">PramodMadabhavi</span>:{'\n'}
                      {'    '}
                      <span className="text-on-surface-variant">role</span> ={' '}
                      <span className="text-on-cyan-container">
                        &quot;3rd-Year CSE Student &amp; AI Engineer&quot;
                      </span>
                      {'\n'}
                      {'    '}
                      <span className="text-on-surface-variant">campus</span> ={' '}
                      <span className="text-on-surface">
                        &quot;{PROFILE.institution}&quot;
                      </span>
                      {'\n'}
                      {'    '}
                      <span className="text-on-surface-variant">passion</span> ={' '}
                      <span className="text-on-surface">
                        &quot;Solving real-world problems with AI &amp; ML&quot;
                      </span>
                      {'\n'}
                      {'    '}
                      <span className="text-on-surface-variant">building</span> = [
                      <span className="text-cyan">&quot;Machine Learning&quot;</span>,{' '}
                      <span className="text-cyan">&quot;RAG Apps&quot;</span>,{' '}
                      <span className="text-cyan">&quot;LLM APIs&quot;</span>]{'\n'}
                      {'    '}
                      <span className="text-on-surface-variant">exploring</span> = [
                      <span className="text-electric-blue">&quot;LangChain&quot;</span>,{' '}
                      <span className="text-electric-blue">&quot;Agentic AI&quot;</span>,{' '}
                      <span className="text-electric-blue">&quot;AI Workflows&quot;</span>]
                      {'\n\n'}
                      {'    '}
                      <span className="text-electric-blue">def</span>{' '}
                      <span className="text-cyan">mission</span>(self) -&gt;{' '}
                      <span className="text-on-accent-purple-container">str</span>:{'\n'}
                      {'        '}
                      <span className="text-electric-blue">return</span> ({'\n'}
                      {'            '}
                      <span className="text-on-surface">
                        &quot;Build practical, scalable &amp; impactful intelligent systems.&quot;
                      </span>
                      {'\n'}
                      {'        '})
                    </pre>
                  </div>
                </div>
              </TiltCard>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-sm lg:gap-md pt-xs">
                <div className="about-stat-3d flex sm:flex-col items-baseline sm:items-start justify-between gap-xs p-md rounded-lg bg-surface-container/90 backdrop-blur-md border border-outline hover:border-cyan">
                  <span className="font-display text-headline-lg-mobile lg:text-headline-lg text-cyan tabular-nums">
                    {PROFILE.cgpa}
                  </span>
                  <span className="font-label text-label-md text-on-surface-variant">CGPA</span>
                </div>
                <div className="about-stat-3d flex sm:flex-col items-baseline sm:items-start justify-between gap-xs p-md rounded-lg bg-surface-container/90 backdrop-blur-md border border-outline hover:border-electric-blue">
                  <span className="font-display text-headline-lg-mobile lg:text-headline-lg text-electric-blue tabular-nums">
                    {PROFILE.dsaSolved}
                  </span>
                  <span className="font-label text-label-md text-on-surface-variant">
                    DSA Problems Solved
                  </span>
                </div>
                <div className="about-stat-3d flex sm:flex-col items-baseline sm:items-start justify-between gap-xs p-md rounded-lg bg-surface-container/90 backdrop-blur-md border border-outline hover:border-accent-purple">
                  <span className="font-display text-headline-lg-mobile lg:text-headline-lg text-on-surface tabular-nums">
                    {PROFILE.amazonRank}
                  </span>
                  <span className="font-label text-label-md text-on-surface-variant">
                    Amazon ML Challenge 2026
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <AboutTesseractCanvas />
            </div>
          </div>
        </div>
      </section>

      {/* 5. TECHNICAL SKILLS */}
      <section
        id="skills"
        className="py-3xl lg:py-section px-md lg:px-xl bg-surface-container/60 border-t border-outline-variant"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-xl lg:gap-2xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-md">
            <div className="flex flex-col gap-xs lg:gap-sm">
              <span className="font-label text-label-sm lg:text-label-md text-cyan uppercase">
                02 // CAPABILITIES
              </span>
              <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface-container">
                My Technical Arsenal.
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-sm">
              <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-surface-container-high border border-outline font-label text-label-sm text-on-surface">
                <span className="w-2 h-2 rounded-full bg-electric-blue" />
                <span>Core Stack</span>
              </span>
              <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-cyan-container border border-cyan/50 font-label text-label-sm text-on-cyan-container">
                <span className="w-2 h-2 rounded-full bg-cyan" />
                <span>Currently Learning</span>
              </span>
            </div>
          </div>

          <SkillGalaxy />
        </div>
      </section>

      {/* 6. FEATURED PROJECTS */}
      <section
        id="projects"
        ref={projectsSectionRef}
        className="relative overflow-hidden py-3xl lg:py-section px-md lg:px-xl border-t border-outline-variant"
      >
        <div className="pointer-events-none absolute inset-0 lab-grid-bg opacity-20" />
        <NeuralNetworkBgCanvas
          id="projects-neural-bg"
          containerRef={projectsSectionRef}
          nodeCount={42}
          pulseCount={14}
          maxDist={210}
        />
        <div
          className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-surface/70 via-surface/35 to-surface/70"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-accent-purple/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-12 left-1/4 w-80 h-80 rounded-full bg-cyan/10 blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-xl lg:gap-2xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-lg">
            <div className="flex flex-col gap-xs lg:gap-sm">
              <span className="font-label text-label-sm lg:text-label-md text-cyan uppercase">
                03 // SELECTED BUILDS
              </span>
              <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface">
                Things I&apos;ve Built.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-sm self-start lg:self-auto">
              {/* Interactive Filter Pills */}
              <div
                className="flex flex-wrap items-center gap-xs p-xs rounded-full bg-surface-container/90 backdrop-blur-md border border-outline"
                role="tablist"
                aria-label="Filter projects by category"
              >
                {(
                  [
                    { id: 'all', label: 'All (4)' },
                    { id: 'rag', label: 'RAG & LLMs' },
                    { id: 'agentic', label: 'Agentic AI' },
                    { id: 'ml', label: 'ML' },
                    { id: 'wip', label: 'In Progress' },
                  ] as { id: ProjectFilter; label: string }[]
                ).map((tab) => {
                  const active = projectFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-pressed={active}
                      onClick={() => setProjectFilter(tab.id)}
                      className={`project-filter-btn cursor-pointer px-md py-xs rounded-full font-label text-label-sm transition-colors duration-200 whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-cyan text-on-cyan'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={onOpenShowcase}
                className="zenz-btn-secondary cursor-pointer inline-flex items-center gap-xs px-md py-xs rounded-full bg-surface-container-high border border-accent-purple/50 text-on-accent-purple-container font-label text-label-sm hover:border-cyan hover:text-cyan whitespace-nowrap shrink-0"
              >
                <span>Case Studies View</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  open_in_new
                </span>
              </button>
            </div>
          </div>

          {/* PROJECT 01 — EARNINGSIQ */}
          {(projectFilter === 'all' || projectFilter === 'rag') && (
            <TiltCard className="project-3d-card group relative overflow-hidden rounded-xl bg-surface-container/90 backdrop-blur-md border border-outline hover:border-accent-purple">
              <div className="h-1 w-full bg-gradient-to-r from-accent-purple via-cyan to-electric-blue" />
              <div className="zenz-glare pointer-events-none absolute inset-0 z-0" />

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-sm px-lg lg:px-xl py-sm bg-surface-container-lowest/85 border-b border-outline-variant">
                <div className="flex items-center gap-sm">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-electric-blue" />
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan" />
                    <span className="w-2.5 h-2.5 rounded-full bg-accent-purple" />
                  </div>
                  <span className="font-label text-label-sm text-on-surface-variant">
                    {earningsIQ.fileName}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-sm">
                  <span className="px-md py-xs rounded-full bg-accent-purple-container text-on-accent-purple-container font-label text-label-sm tabular-nums border border-accent-purple/40">
                    {earningsIQ.badgeText}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-cyan">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
                    <span>01 // FLAGSHIP</span>
                  </span>
                </div>
              </div>

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-lg lg:gap-xl p-lg lg:p-xl">
                <div className="lg:col-span-6 project-3d-media relative rounded-lg overflow-hidden border border-outline bg-surface-container-lowest">
                  <img
                    src={earningsIQ.image}
                    alt={earningsIQ.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover aspect-video lg:aspect-auto transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-container-lowest/90 via-transparent to-surface-container-lowest/20" />
                  <span className="pointer-events-none absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-cyan/80" />
                  <span className="pointer-events-none absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-cyan/80" />
                  <span className="pointer-events-none absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-accent-purple/80" />
                  <span className="pointer-events-none absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-accent-purple/80" />

                  <div className="project-3d-badge pointer-events-none absolute top-sm left-sm px-sm py-xs rounded-full bg-surface-container/90 backdrop-blur-md border border-cyan/50 flex items-center gap-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
                    <span className="font-label text-label-sm text-cyan uppercase">
                      {earningsIQ.mediaBadge}
                    </span>
                  </div>
                  <div className="pointer-events-none absolute bottom-sm left-sm right-sm flex items-center justify-between gap-sm px-md py-xs rounded-md bg-surface-container/85 backdrop-blur-md border border-outline/80">
                    <span className="font-label text-label-sm text-on-surface-variant truncate">
                      {earningsIQ.mediaFooterLeft}
                    </span>
                    <span className="font-label text-label-sm text-cyan whitespace-nowrap">
                      {earningsIQ.mediaFooterRight}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-6 flex flex-col justify-between gap-lg">
                  <div className="flex flex-col gap-md">
                    <span className="font-label text-label-md text-cyan">{earningsIQ.kicker}</span>
                    <h3 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface-container">
                      {earningsIQ.title}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {earningsIQ.shortDescription}
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-xs font-body text-body-sm text-on-surface-variant">
                      {earningsIQ.compactFeatures.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-center gap-xs px-sm py-xs rounded-md bg-surface-container-high/55 border border-outline-variant"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-xs pt-xs">
                      {earningsIQ.tech.map((t) => (
                        <span
                          key={t}
                          className="px-sm py-xs rounded-full bg-surface-container-high border border-outline font-label text-label-sm text-on-surface"
                        >
                          <span className="text-cyan mr-1">#</span>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <footer className="flex flex-wrap items-center gap-md pt-md border-t border-outline-variant">
                    <a
                      href={earningsIQ.liveDemoHref}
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
                    <a
                      href={earningsIQ.githubHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-component-variant="secondary"
                      className="inline-flex items-center gap-xs px-lg py-sm rounded-DEFAULT bg-surface-container-high text-on-surface border border-outline font-body text-label-lg transition duration-interactive-hover hover:border-cyan hover:text-cyan"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        code
                      </span>
                      <span>GitHub</span>
                    </a>
                  </footer>
                </div>
              </div>
            </TiltCard>
          )}

          {/* PROJECTS 02 & 03 */}
          {(projectFilter === 'all' ||
            projectFilter === 'agentic' ||
            projectFilter === 'ml') && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl items-stretch">
              {/* PROJECT 02 — SKILLPATH AI */}
              {(projectFilter === 'all' || projectFilter === 'agentic') && (
                <TiltCard className="project-3d-card group relative overflow-hidden h-full flex flex-col justify-between rounded-xl bg-surface-container/90 backdrop-blur-md border border-outline hover:border-electric-blue">
                  <div className="h-1 w-full bg-gradient-to-r from-electric-blue via-accent-purple to-cyan" />
                  <div className="zenz-glare pointer-events-none absolute inset-0 z-0" />

                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-sm px-lg lg:px-xl py-sm bg-surface-container-lowest/85 border-b border-outline-variant">
                    <div className="flex items-center gap-sm">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="w-2.5 h-2.5 rounded-full bg-electric-blue" />
                        <span className="w-2.5 h-2.5 rounded-full bg-accent-purple" />
                        <span className="w-2.5 h-2.5 rounded-full bg-cyan" />
                      </div>
                      <span className="font-label text-label-sm text-on-surface-variant">
                        {skillPath.fileName}
                      </span>
                    </div>
                    <span className="px-sm py-xs rounded-full bg-electric-blue-container text-on-electric-blue-container border border-electric-blue/40 font-label text-label-sm">
                      {skillPath.badgeText}
                    </span>
                  </div>

                  <div className="relative z-10 flex-1 flex flex-col justify-between gap-lg p-lg lg:p-xl">
                    <div className="flex flex-col gap-md">
                      <div className="project-3d-media relative rounded-lg overflow-hidden border border-outline bg-surface-container-lowest">
                        <img
                          src={skillPath.image}
                          alt={skillPath.imageAlt}
                          referrerPolicy="no-referrer"
                          className="w-full aspect-video object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-container-lowest/90 via-transparent to-surface-container-lowest/15" />
                        <span className="pointer-events-none absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-electric-blue/80" />
                        <span className="pointer-events-none absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-electric-blue/80" />
                        <div className="project-3d-badge pointer-events-none absolute top-sm left-sm px-sm py-xs rounded-full bg-surface-container/90 backdrop-blur-md border border-electric-blue/50 flex items-center gap-xs">
                          <span className="w-1.5 h-1.5 rounded-full bg-electric-blue animate-pulse" />
                          <span className="font-label text-label-sm text-electric-blue uppercase">
                            {skillPath.mediaBadge}
                          </span>
                        </div>
                        <div className="pointer-events-none absolute bottom-sm left-sm right-sm flex items-center justify-between gap-sm px-md py-xs rounded-md bg-surface-container/85 backdrop-blur-md border border-outline/80">
                          <span className="font-label text-label-sm text-on-surface-variant">
                            {skillPath.mediaFooterLeft}
                          </span>
                          <span className="font-label text-label-sm text-electric-blue">
                            {skillPath.mediaFooterRight}
                          </span>
                        </div>
                      </div>
                      <span className="font-label text-label-md text-electric-blue">
                        {skillPath.kicker}
                      </span>
                      <h3 className="font-headline text-headline-md text-on-surface-container">
                        {skillPath.title}
                      </h3>
                      <p className="font-body text-body-md text-on-surface-variant text-pretty">
                        {skillPath.shortDescription}
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-xs font-body text-body-sm text-on-surface-variant">
                        {skillPath.compactFeatures.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-center gap-xs px-sm py-xs rounded-md bg-surface-container-high/55 border border-outline-variant"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-electric-blue shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-xs pt-xs">
                        {skillPath.tech.map((t) => (
                          <span
                            key={t}
                            className="px-sm py-xs rounded-full bg-surface-container-high border border-outline font-label text-label-sm text-on-surface"
                          >
                            <span className="text-electric-blue mr-1">#</span>
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <footer className="flex items-center gap-md pt-md border-t border-outline-variant">
                      <a
                        href={skillPath.githubHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-component-variant="secondary"
                        className="inline-flex items-center gap-xs px-lg py-sm rounded-DEFAULT bg-surface-container-high text-on-surface border border-outline font-body text-label-lg transition duration-interactive-hover hover:border-electric-blue hover:text-electric-blue"
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          code
                        </span>
                        <span>GitHub</span>
                      </a>
                    </footer>
                  </div>
                </TiltCard>
              )}

              {/* PROJECT 03 — FOREST FIRE RISK PREDICTOR */}
              {(projectFilter === 'all' || projectFilter === 'ml') && (
                <TiltCard className="project-3d-card group relative overflow-hidden h-full flex flex-col justify-between rounded-xl bg-surface-container/90 backdrop-blur-md border border-outline hover:border-cyan">
                  <div className="h-1 w-full bg-gradient-to-r from-cyan via-accent-purple to-electric-blue" />
                  <div className="zenz-glare pointer-events-none absolute inset-0 z-0" />

                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-sm px-lg lg:px-xl py-sm bg-surface-container-lowest/85 border-b border-outline-variant">
                    <div className="flex items-center gap-sm">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="w-2.5 h-2.5 rounded-full bg-cyan" />
                        <span className="w-2.5 h-2.5 rounded-full bg-accent-purple" />
                        <span className="w-2.5 h-2.5 rounded-full bg-electric-blue" />
                      </div>
                      <span className="font-label text-label-sm text-on-surface-variant">
                        {forestFire.fileName}
                      </span>
                    </div>
                    <span className="px-sm py-xs rounded-full bg-cyan-container text-on-cyan-container border border-cyan/40 font-label text-label-sm">
                      {forestFire.badgeText}
                    </span>
                  </div>

                  <div className="relative z-10 flex-1 flex flex-col justify-between gap-lg p-lg lg:p-xl">
                    <div className="flex flex-col gap-md">
                      <div className="project-3d-media relative rounded-lg overflow-hidden border border-outline bg-surface-container-lowest">
                        <img
                          src={forestFire.image}
                          alt={forestFire.imageAlt}
                          referrerPolicy="no-referrer"
                          className="w-full aspect-video object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-container-lowest/90 via-transparent to-surface-container-lowest/15" />
                        <span className="pointer-events-none absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-cyan/80" />
                        <span className="pointer-events-none absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-cyan/80" />
                        <div className="project-3d-badge pointer-events-none absolute top-sm left-sm px-sm py-xs rounded-full bg-surface-container/90 backdrop-blur-md border border-cyan/50 flex items-center gap-xs">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
                          <span className="font-label text-label-sm text-cyan uppercase">
                            {forestFire.mediaBadge}
                          </span>
                        </div>
                        <div className="pointer-events-none absolute bottom-sm left-sm right-sm flex items-center justify-between gap-sm px-md py-xs rounded-md bg-surface-container/85 backdrop-blur-md border border-outline/80">
                          <span className="font-label text-label-sm text-on-surface-variant">
                            {forestFire.mediaFooterLeft}
                          </span>
                          <span className="font-label text-label-sm text-cyan">
                            {forestFire.mediaFooterRight}
                          </span>
                        </div>
                      </div>
                      <span className="font-label text-label-md text-cyan">
                        {forestFire.kicker}
                      </span>
                      <h3 className="font-headline text-headline-md text-on-surface-container">
                        {forestFire.title}
                      </h3>
                      <p className="font-body text-body-md text-on-surface-variant text-pretty">
                        {forestFire.shortDescription}
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-xs font-body text-body-sm text-on-surface-variant">
                        {forestFire.compactFeatures.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-center gap-xs px-sm py-xs rounded-md bg-surface-container-high/55 border border-outline-variant"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-xs pt-xs">
                        {forestFire.tech.map((t) => (
                          <span
                            key={t}
                            className="px-sm py-xs rounded-full bg-surface-container-high border border-outline font-label text-label-sm text-on-surface"
                          >
                            <span className="text-cyan mr-1">#</span>
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <footer className="flex flex-wrap items-center gap-md pt-md border-t border-outline-variant">
                      <a
                        href={forestFire.liveDemoHref}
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
                      <a
                        href={forestFire.githubHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-component-variant="secondary"
                        className="inline-flex items-center gap-xs px-lg py-sm rounded-DEFAULT bg-surface-container-high text-on-surface border border-outline font-body text-label-lg transition duration-interactive-hover hover:border-cyan hover:text-cyan"
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          code
                        </span>
                        <span>GitHub</span>
                      </a>
                    </footer>
                  </div>
                </TiltCard>
              )}
            </div>
          )}

          {/* PROJECT 04 — GOURMET */}
          {(projectFilter === 'all' || projectFilter === 'wip') && (
            <TiltCard className="project-3d-card group relative overflow-hidden rounded-xl bg-surface-container-lowest/90 backdrop-blur-md border border-dashed border-outline hover:border-cyan/60">
              <div className="zenz-glare pointer-events-none absolute inset-0 z-0" />
              <div className="relative z-10 flex items-center justify-between gap-sm px-lg lg:px-xl py-sm bg-surface-container/70 border-b border-dashed border-outline-variant">
                <div className="flex items-center gap-sm">
                  <span className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
                  <span className="font-label text-label-sm text-on-surface-variant">
                    {gourmet.fileName}
                  </span>
                </div>
                <span className="px-md py-xs rounded-full bg-cyan-container text-on-cyan-container border border-cyan/50 font-label text-label-sm">
                  {gourmet.badgeText}
                </span>
              </div>

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-lg lg:gap-xl p-lg lg:p-xl">
                <div className="lg:col-span-5 project-3d-media relative rounded-lg border border-dashed border-outline bg-surface-container/40 lab-grid-bg flex flex-col items-center justify-center p-xl min-h-48 text-center gap-sm">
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
                <div className="lg:col-span-7 flex flex-col justify-center gap-md">
                  <span className="font-label text-label-md text-on-surface-variant">
                    {gourmet.kicker}
                  </span>
                  <h3 className="font-headline text-headline-md text-on-surface">
                    {gourmet.title}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {gourmet.shortDescription}
                  </p>
                  <div className="flex flex-wrap items-center gap-sm">
                    {gourmet.tech.map((t) => (
                      <span
                        key={t}
                        className="px-md py-xs rounded-full bg-surface-container border border-dashed border-outline font-label text-label-sm text-on-surface-variant"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </TiltCard>
          )}
        </div>
      </section>

      {/* 7. EXPERIENCE & ACHIEVEMENTS */}
      <section
        id="experience"
        className="relative overflow-hidden py-3xl lg:py-section px-md lg:px-xl bg-surface-container/60 border-t border-outline-variant"
      >
        <div className="pointer-events-none absolute inset-0 lab-grid-bg opacity-20" />
        <div className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-accent-purple/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-electric-blue/10 blur-3xl" />

        <div className="relative z-10 max-w-5xl mx-auto flex flex-col gap-xl lg:gap-2xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-md">
            <div className="flex flex-col gap-xs lg:gap-sm">
              <span className="font-label text-label-sm lg:text-label-md text-cyan uppercase">
                04 // TRACK RECORD
              </span>
              <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface-container">
                Milestones &amp; Recognition.
              </h2>
            </div>
            <div className="self-start sm:self-auto inline-flex items-center gap-xs px-md py-xs rounded-full bg-surface-container/90 backdrop-blur-md border border-accent-purple/40">
              <span className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
              <span className="font-label text-label-sm text-cyan uppercase">
                3 VERIFIED ACHIEVEMENTS // 2026
              </span>
            </div>
          </div>

          <div className="relative sm:pl-12 flex flex-col gap-lg lg:gap-xl">
            <div className="hidden sm:block pointer-events-none absolute left-[18px] top-4 bottom-4 w-1 rounded-full bg-gradient-to-b from-accent-purple via-electric-blue to-cyan opacity-80" />

            {EXPERIENCE_MILESTONES.map((ms) => {
              const isPurple = ms.tone === 'purple';
              const isMagenta = ms.tone === 'magenta';
              const barGrad = isPurple
                ? 'from-accent-purple via-cyan to-electric-blue'
                : isMagenta
                  ? 'from-electric-blue via-accent-purple to-cyan'
                  : 'from-cyan via-accent-purple to-electric-blue';
              const borderHover = isPurple
                ? 'hover:border-accent-purple'
                : isMagenta
                  ? 'hover:border-electric-blue'
                  : 'hover:border-cyan';
              const orbClass = isPurple
                ? 'candy-orb-purple text-on-accent-purple-container'
                : isMagenta
                  ? 'candy-orb-magenta text-electric-blue'
                  : 'candy-orb-cyan text-cyan';
              const badgeCls = isPurple
                ? 'bg-accent-purple-container text-on-accent-purple-container border-accent-purple/40'
                : isMagenta
                  ? 'bg-electric-blue-container text-on-electric-blue-container border-electric-blue/40'
                  : 'bg-cyan-container text-on-cyan-container border-cyan/40';
              const dateCls = isMagenta ? 'text-electric-blue' : 'text-cyan';
              const iconBoxCls = isPurple
                ? 'bg-accent-purple-container/80 border-accent-purple/50 text-on-accent-purple-container'
                : isMagenta
                  ? 'bg-electric-blue-container/80 border-electric-blue/50 text-on-electric-blue-container'
                  : 'bg-cyan-container/80 border-cyan/50 text-on-cyan-container';
              const hashCls = isMagenta ? 'text-electric-blue' : 'text-cyan';
              const numCls = isPurple
                ? 'text-accent-purple/10'
                : isMagenta
                  ? 'text-electric-blue/10'
                  : 'text-cyan/10';

              return (
                <div key={ms.num} className="relative">
                  <div
                    className={`hidden sm:flex absolute -left-12 top-8 w-10 h-10 rounded-full candy-3d-node ${orbClass} items-center justify-center z-20`}
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-title-md">{ms.icon}</span>
                  </div>

                  <TiltCard
                    className={`project-3d-card group relative overflow-hidden rounded-xl bg-surface-container/90 backdrop-blur-md border border-outline ${borderHover}`}
                  >
                    <div className={`h-1 w-full bg-gradient-to-r ${barGrad}`} />
                    <div className="zenz-glare pointer-events-none absolute inset-0 z-0" />

                    <div className="relative z-10 flex flex-wrap items-center justify-between gap-sm px-lg lg:px-xl py-sm bg-surface-container-lowest/85 border-b border-outline-variant">
                      <div className="flex items-center gap-sm">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="w-2.5 h-2.5 rounded-full bg-accent-purple" />
                          <span className="w-2.5 h-2.5 rounded-full bg-cyan" />
                          <span className="w-2.5 h-2.5 rounded-full bg-electric-blue" />
                        </div>
                        <span className="font-label text-label-sm text-on-surface-variant">
                          {ms.logFile}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-sm">
                        <span
                          className={`px-sm py-xs rounded-full border font-label text-label-sm tabular-nums ${badgeCls}`}
                        >
                          {ms.badge}
                        </span>
                        <span className={`font-label text-label-md tabular-nums ${dateCls}`}>
                          {ms.date}
                        </span>
                      </div>
                    </div>

                    <div className="relative z-10 p-lg lg:p-xl flex flex-col gap-md">
                      <span
                        className={`pointer-events-none absolute right-6 top-4 font-display text-display-xl ${numCls} select-none`}
                        aria-hidden="true"
                      >
                        {ms.num}
                      </span>
                      <div className="flex items-start gap-md">
                        <div
                          className={`w-12 h-12 shrink-0 rounded-lg border flex items-center justify-center ${iconBoxCls}`}
                        >
                          <span
                            className="material-symbols-outlined text-headline-md"
                            aria-hidden="true"
                          >
                            {ms.icon}
                          </span>
                        </div>
                        <div className="flex flex-col gap-xs">
                          <h3 className="font-headline text-title-lg text-on-surface">{ms.title}</h3>
                          <p className="font-body text-body-md text-on-surface-variant text-pretty">
                            {ms.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-xs pt-xs">
                        {ms.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-sm py-xs rounded-full bg-surface-container-high border border-outline font-label text-label-sm text-on-surface"
                          >
                            <span className={`${hashCls} mr-1`}>#</span>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </TiltCard>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. EDUCATION & 9. CERTIFICATIONS */}
      <section
        id="education"
        className="py-3xl lg:py-section px-md lg:px-xl border-t border-outline-variant"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-2xl lg:gap-3xl">
          {/* Education — 3D Zenz Candy-Crush Saga Level Map */}
          <div className="flex flex-col gap-xl">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-md">
              <div className="flex flex-col gap-xs lg:gap-sm">
                <span className="font-label text-label-sm lg:text-label-md text-cyan uppercase">
                  05 // ACADEMICS
                </span>
                <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface">
                  My Academic Journey.
                </h2>
              </div>
              <span className="self-start sm:self-auto px-md py-xs rounded-full bg-surface-container border border-cyan/40 font-label text-label-sm text-cyan uppercase">
                SAGA MAP // 4 STAGES
              </span>
            </div>

            <div className="candy-3d-board relative overflow-hidden p-lg lg:p-xl rounded-xl bg-surface-container/90 backdrop-blur-md border border-outline lab-grid-bg flex flex-col gap-xl lg:gap-2xl">
              <div className="relative pt-md pb-md">
                <svg
                  viewBox="0 0 1000 180"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="hidden lg:block pointer-events-none absolute inset-x-0 top-4 w-full h-40 z-0"
                >
                  <defs>
                    <linearGradient id="eduSagaGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#D4FF00" />
                      <stop offset="38%" stopColor="#FF3D8B" />
                      <stop offset="72%" stopColor="#B84DFF" />
                      <stop offset="100%" stopColor="#2A2A3B" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 125 95 C 225 95, 275 75, 375 75 C 475 75, 525 115, 625 115 C 725 115, 775 80, 875 80"
                    fill="none"
                    stroke="rgba(184,77,255,0.22)"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 125 95 C 225 95, 275 75, 375 75 C 475 75, 525 115, 625 115 C 725 115, 775 80, 875 80"
                    fill="none"
                    stroke="url(#eduSagaGrad)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    className="candy-path-flow"
                  />
                </svg>

                <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-lg lg:gap-xl items-start">
                  {EDU_LEVELS.map((lvl, idx) => {
                    const isPressed = activeEduLevel === lvl.level;
                    const yOffset =
                      idx === 1
                        ? 'lg:-translate-y-4'
                        : idx === 2
                          ? 'lg:translate-y-5'
                          : idx === 3
                            ? 'lg:-translate-y-3'
                            : '';

                    return (
                      <div
                        key={lvl.level}
                        className={`flex flex-col items-center text-center gap-sm ${yOffset}`}
                      >
                        {lvl.stars && (
                          <div
                            className={`flex items-center gap-xs ${lvl.accentText}`}
                            aria-label={`${lvl.stars} of 3 stars`}
                          >
                            <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                              star
                            </span>
                            <span
                              className="material-symbols-outlined text-title-md -translate-y-1"
                              aria-hidden="true"
                            >
                              star
                            </span>
                            <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                              star
                            </span>
                          </div>
                        )}
                        {lvl.isActive && (
                          <span className="px-sm py-xs rounded-full bg-cyan text-on-cyan font-label text-label-sm uppercase">
                            Active Stage
                          </span>
                        )}
                        {lvl.isLocked && (
                          <div
                            className="flex items-center gap-xs text-on-surface-variant"
                            aria-label="Upcoming milestone"
                          >
                            <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                              lock_open
                            </span>
                          </div>
                        )}

                        <button
                          type="button"
                          aria-pressed={isPressed}
                          onClick={() => setActiveEduLevel(lvl.level)}
                          className={`edu-saga-node cursor-pointer candy-3d-node ${lvl.orbClass} ${
                            lvl.isActive
                              ? 'w-20 h-20 lg:w-24 lg:h-24 ring-4 ring-accent-purple/30'
                              : 'w-16 h-16 lg:w-20 lg:h-20'
                          } rounded-full flex flex-col items-center justify-center ${
                            lvl.accentText
                          } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan`}
                        >
                          <span
                            className={`material-symbols-outlined ${
                              lvl.isActive ? 'text-headline-md lg:text-headline-lg' : 'text-headline-md'
                            }`}
                            aria-hidden="true"
                          >
                            {lvl.icon}
                          </span>
                          <span className="font-label text-label-sm uppercase">
                            {lvl.shortLabel}
                          </span>
                        </button>

                        <div
                          className={`px-md py-xs rounded-lg bg-surface/90 border ${lvl.borderClass} flex flex-col`}
                        >
                          <span
                            className={`font-headline text-title-md ${
                              lvl.isLocked ? 'text-on-surface-variant' : 'text-on-surface'
                            }`}
                          >
                            {lvl.title}
                          </span>
                          <span
                            className={`font-label text-label-sm tabular-nums ${
                              lvl.isActive ? 'text-cyan' : lvl.accentText
                            }`}
                          >
                            {lvl.subLabel}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Interactive Level HUD Detail Card */}
              <TiltCard className="project-3d-card relative overflow-hidden p-lg lg:p-xl rounded-xl bg-surface/95 border border-outline hover:border-accent-purple grid grid-cols-1 lg:grid-cols-12 gap-lg lg:gap-xl items-center">
                <div className="zenz-glare pointer-events-none absolute inset-0 z-0" />
                <div className="relative z-10 lg:col-span-8 flex flex-col gap-sm">
                  <div className="flex flex-wrap items-center gap-md">
                    <span className="font-label text-label-md text-cyan tabular-nums">
                      {activeEdu.era}
                    </span>
                    <span className="px-md py-xs rounded-full bg-accent-purple-container text-on-accent-purple-container font-label text-label-sm">
                      {activeEdu.badge}
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-md text-on-surface-container">
                    {activeEdu.level === '3'
                      ? PROFILE.institution
                      : activeEdu.level === '1'
                        ? 'Secondary School Certificate (SSC)'
                        : activeEdu.level === '2'
                          ? 'Higher Secondary Certificate (HSC)'
                          : 'B.E. Graduation & AI Engineering'}
                  </h3>
                  <p className="font-body text-body-md lg:text-body-lg text-on-surface">
                    {activeEdu.desc}
                  </p>
                </div>
                <div className="relative z-10 lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-md pt-md lg:pt-0 lg:pl-xl border-t lg:border-t-0 lg:border-l border-outline-variant">
                  <div className="flex flex-col">
                    <span className="font-display text-title-lg lg:text-headline-md text-cyan tabular-nums">
                      {PROFILE.cgpa}
                    </span>
                    <span className="font-label text-label-sm text-on-surface-variant">
                      Current CGPA
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-display text-title-lg text-on-surface tabular-nums">
                      70.67%
                    </span>
                    <span className="font-label text-label-sm text-on-surface-variant">HSC</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-display text-title-lg text-on-surface tabular-nums">
                      81.20%
                    </span>
                    <span className="font-label text-label-sm text-on-surface-variant">SSC</span>
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>

          {/* Certifications */}
          <div
            id="certifications"
            className="flex flex-col gap-xl pt-xl border-t border-outline-variant"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-md">
              <div className="flex flex-col gap-xs lg:gap-sm">
                <span className="font-label text-label-sm lg:text-label-md text-cyan uppercase">
                  06 // CREDENTIALS
                </span>
                <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface">
                  Always Learning.
                </h2>
              </div>
              <span className="self-start sm:self-auto px-md py-xs rounded-full bg-surface-container border border-cyan/40 font-label text-label-sm text-cyan uppercase">
                6 VERIFIED CREDENTIALS
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-lg items-stretch">
              {CERTIFICATIONS.map((cert) => {
                const isCyan = cert.tone === 'cyan';
                const isMagenta = cert.tone === 'magenta';
                const barGrad = isCyan
                  ? 'from-cyan via-accent-purple to-electric-blue'
                  : isMagenta
                    ? 'from-electric-blue via-accent-purple to-cyan'
                    : 'from-accent-purple via-cyan to-electric-blue';
                const borderHover = isCyan
                  ? 'hover:border-cyan'
                  : isMagenta
                    ? 'hover:border-electric-blue'
                    : 'hover:border-accent-purple';
                const chipCls = isCyan
                  ? 'bg-cyan-container text-on-cyan-container'
                  : isMagenta
                    ? 'bg-electric-blue-container text-on-electric-blue-container'
                    : 'bg-accent-purple-container text-on-accent-purple-container';
                const iconCls = isCyan
                  ? 'text-cyan'
                  : isMagenta
                    ? 'text-electric-blue'
                    : 'text-on-accent-purple-container';

                return (
                  <TiltCard
                    key={cert.num}
                    className={`project-3d-card group relative overflow-hidden h-full flex flex-col justify-between rounded-xl bg-surface-container/90 backdrop-blur-md border border-outline ${borderHover}`}
                  >
                    <div className={`h-1 w-full bg-gradient-to-r ${barGrad}`} />
                    <div className="zenz-glare pointer-events-none absolute inset-0 z-0" />
                    <div className="relative z-10 p-lg flex-1 flex flex-col justify-between gap-md">
                      <div className="flex flex-col gap-xs">
                        <div className="flex items-center justify-between gap-sm">
                          <span
                            className={`px-sm py-xs rounded-full font-label text-label-sm uppercase ${chipCls}`}
                          >
                            {cert.issuer}
                          </span>
                          <span
                            className={`material-symbols-outlined text-title-lg ${iconCls}`}
                            aria-hidden="true"
                          >
                            verified
                          </span>
                        </div>
                        <h3 className="font-headline text-title-md text-on-surface-container pt-xs">
                          {cert.title}
                        </h3>
                      </div>
                      <span className="font-label text-label-sm text-on-surface-variant">
                        {cert.category}
                      </span>
                    </div>
                  </TiltCard>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 10. MY JOURNEY TO AI ENGINEERING */}
      <JourneySection />

      {/* 11. CONTACT SECTION */}
      <section
        id="contact"
        ref={contactSectionRef}
        className="relative overflow-hidden py-3xl lg:py-section px-md lg:px-xl border-t border-outline-variant"
      >
        <NeuralNetworkBgCanvas
          id="contact-neural-bg"
          containerRef={contactSectionRef}
          nodeCount={34}
          pulseCount={12}
          maxDist={200}
        />
        <div
          className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-surface/75 via-surface/35 to-surface/80"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-xl lg:gap-2xl items-start">
          <div className="lg:col-span-6 flex flex-col gap-lg">
            <div className="flex flex-col gap-xs lg:gap-sm">
              <span className="font-label text-label-sm lg:text-label-md text-cyan uppercase">
                08 // CONNECT
              </span>
              <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
                Let&apos;s Build Something Intelligent.
              </h2>
            </div>

            <TiltCard
              className="about-code-3d group relative overflow-hidden rounded-xl bg-surface-container/95 backdrop-blur-md border border-outline"
              style={{ perspective: '1100px' }}
            >
              <div className="zenz-glare pointer-events-none absolute inset-0 z-20" />
              <div className="relative z-10 flex items-center justify-between px-md lg:px-lg py-sm border-b border-outline-variant bg-surface-container-high/90">
                <div className="flex items-center gap-xs">
                  <span className="w-2.5 h-2.5 rounded-full bg-electric-blue" />
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan" />
                  <span className="w-2.5 h-2.5 rounded-full bg-accent-purple" />
                  <span className="ml-xs lg:ml-sm font-label text-label-sm text-on-surface-variant">
                    connect_pramod.py
                  </span>
                </div>
                <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-cyan-container border border-cyan/40 font-label text-label-sm text-on-cyan-container">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
                  <span>OPEN TO COLLAB</span>
                </span>
              </div>

              <div className="about-code-inner relative z-10 p-md lg:p-lg font-label text-label-md lg:text-body-sm leading-relaxed overflow-x-auto">
                <div className="flex gap-md">
                  <div
                    className="hidden sm:block select-none text-right text-on-surface-variant/50 pr-sm border-r border-outline-variant tabular-nums"
                    aria-hidden="true"
                  >
                    {['01', '02', '03', '04', '05', '06', '07', '08'].map((ln) => (
                      <div key={ln}>{ln}</div>
                    ))}
                  </div>
                  <pre className="m-0 font-label text-label-md lg:text-body-sm text-on-surface whitespace-pre-wrap">
                    <span className="text-on-surface-variant"># 08 // COLLABORATE &amp; BUILD</span>
                    {'\n'}
                    <span className="text-electric-blue">async def</span>{' '}
                    <span className="text-cyan font-bold">connect</span>({'\n'}
                    {'    '}
                    <span className="text-on-surface-variant">email</span>=
                    <span className="text-on-cyan-container">&quot;{PROFILE.email}&quot;</span>,
                    {'\n'}
                    {'    '}
                    <span className="text-on-surface-variant">focus</span>=[
                    <span className="text-cyan">&quot;AI Engineering&quot;</span>,{' '}
                    <span className="text-cyan">&quot;RAG&quot;</span>,{' '}
                    <span className="text-cyan">&quot;Agentic AI&quot;</span>],{'\n'}
                    {'    '}
                    <span className="text-on-surface-variant">status</span>=
                    <span className="text-on-surface">
                      &quot;Open to AI/ML &amp; SWE opportunities&quot;
                    </span>
                    {'\n'}) -&gt;{' '}
                    <span className="text-on-accent-purple-container">Collaboration</span>:{'\n'}
                    {'    '}
                    <span className="text-electric-blue">return await</span>{' '}
                    <span className="text-cyan">build_together</span>(innovative=
                    <span className="text-on-accent-purple-container">True</span>)
                  </pre>
                </div>
              </div>
            </TiltCard>

            <div className="flex flex-wrap items-center gap-sm lg:gap-md pt-xs">
              <a
                href={`mailto:${PROFILE.email}`}
                data-component-variant="primary"
                className="inline-flex items-center gap-xs px-lg py-sm rounded-DEFAULT bg-accent-purple text-on-accent-purple font-label text-label-lg transition duration-interactive-hover hover:bg-cyan hover:text-on-cyan"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  mail
                </span>
                <span>Email Me</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-component-variant="secondary"
                className="inline-flex items-center gap-xs px-lg py-sm rounded-DEFAULT bg-surface-container-high text-on-surface border border-outline font-label text-label-lg transition duration-interactive-hover hover:border-electric-blue hover:text-electric-blue"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  hub
                </span>
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-component-variant="secondary"
                className="inline-flex items-center gap-xs px-lg py-sm rounded-DEFAULT bg-surface-container-high text-on-surface border border-outline font-label text-label-lg transition duration-interactive-hover hover:border-cyan hover:text-cyan"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  code
                </span>
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right: 3D Zenz IDE Message Terminal */}
          <div className="lg:col-span-6">
            <TiltCard
              className="about-code-3d group relative overflow-hidden rounded-xl bg-surface-container/95 backdrop-blur-md border border-outline"
              style={{ perspective: '1100px' }}
            >
              <div className="zenz-glare pointer-events-none absolute inset-0 z-20" />
              <div className="relative z-10 flex items-center justify-between px-md lg:px-lg py-sm border-b border-outline-variant bg-surface-container-high/90">
                <div className="flex items-center gap-xs">
                  <span className="w-2.5 h-2.5 rounded-full bg-electric-blue" />
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan" />
                  <span className="w-2.5 h-2.5 rounded-full bg-accent-purple" />
                  <span className="ml-xs lg:ml-sm font-label text-label-sm text-on-surface-variant">
                    send_message.py
                  </span>
                </div>
                <span className="px-sm py-xs rounded-full bg-accent-purple-container border border-accent-purple/40 font-label text-label-sm text-on-accent-purple-container">
                  POST // /connect
                </span>
              </div>

              <form
                id="contact-form"
                onSubmit={handleContactSubmit}
                className="about-code-inner relative z-10 flex flex-col gap-lg p-lg lg:p-xl"
              >
                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-cyan">
                    01 // Name <span className="text-on-surface-variant">(: str)</span>
                  </span>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your name"
                    disabled={formStatus === 'sending'}
                    className="w-full px-md py-sm rounded-DEFAULT bg-surface-container-lowest text-on-surface border border-outline font-label text-body-sm placeholder:text-on-surface-variant focus:border-accent-purple focus:ring-1 focus:ring-accent-purple focus:outline-none disabled:opacity-60"
                  />
                </label>

                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-electric-blue">
                    02 // Email <span className="text-on-surface-variant">(: str)</span>
                  </span>
                  <div className="relative flex items-center">
                    <span
                      aria-hidden="true"
                      className="absolute left-md text-on-surface-variant pointer-events-none"
                    >
                      <span className="material-symbols-outlined text-title-md">mail</span>
                    </span>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="you@company.com"
                      inputMode="email"
                      disabled={formStatus === 'sending'}
                      className="w-full pl-2xl pr-md py-sm rounded-DEFAULT bg-surface-container-lowest text-on-surface border border-outline font-label text-body-sm placeholder:text-on-surface-variant focus:border-cyan focus:ring-1 focus:ring-cyan focus:outline-none disabled:opacity-60"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-on-accent-purple-container">
                    03 // Message <span className="text-on-surface-variant">(: payload)</span>
                  </span>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder="Tell me about your AI project or opportunity..."
                    disabled={formStatus === 'sending'}
                    className="w-full px-md py-sm rounded-DEFAULT bg-surface-container-lowest text-on-surface border border-outline font-label text-body-sm placeholder:text-on-surface-variant focus:border-accent-purple focus:ring-1 focus:ring-accent-purple focus:outline-none disabled:opacity-60"
                  />
                </label>

                <button
                  type="submit"
                  disabled={formStatus === 'sending'}
                  data-component-variant="primary"
                  className="cursor-pointer inline-flex items-center justify-center gap-sm px-lg py-sm rounded-DEFAULT bg-accent-purple text-on-accent-purple font-label text-label-lg transition duration-interactive-hover hover:bg-cyan hover:text-on-cyan disabled:opacity-70 disabled:cursor-wait"
                >
                  <span>
                    {formStatus === 'sending' ? 'transmitting...' : 'execute_send()'}
                  </span>
                  <span
                    className={`material-symbols-outlined text-title-md ${
                      formStatus === 'sending' ? 'animate-spin' : ''
                    }`}
                    aria-hidden="true"
                  >
                    {formStatus === 'sending' ? 'progress_activity' : 'send'}
                  </span>
                </button>

                {formFeedback && (
                  <div
                    id="form-feedback"
                    role="status"
                    aria-live="polite"
                    className={`p-sm rounded-DEFAULT border font-label text-body-sm flex flex-col gap-sm ${
                      formStatus === 'sent'
                        ? 'bg-cyan-container/50 border-cyan/50 text-on-cyan-container'
                        : 'bg-electric-blue-container/40 border-electric-blue/50 text-on-electric-blue-container'
                    }`}
                  >
                    <p>{formFeedback}</p>
                    {formStatus === 'error' && (fallbackGmail || fallbackMailto) && (
                      <div className="flex flex-wrap items-center gap-xs">
                        {fallbackGmail && (
                          <a
                            href={fallbackGmail}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-xs px-md py-xs rounded-DEFAULT bg-cyan text-on-cyan font-label text-label-sm hover:bg-accent-purple hover:text-on-accent-purple transition-colors"
                          >
                            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                              open_in_new
                            </span>
                            <span>Open in Gmail</span>
                          </a>
                        )}
                        {fallbackMailto && (
                          <a
                            href={fallbackMailto}
                            className="inline-flex items-center gap-xs px-md py-xs rounded-DEFAULT bg-surface-container border border-cyan/60 text-cyan font-label text-label-sm hover:bg-cyan hover:text-on-cyan transition-colors"
                          >
                            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                              mail
                            </span>
                            <span>Email App</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </form>
            </TiltCard>
          </div>
        </div>
      </section>
    </main>
  );
}

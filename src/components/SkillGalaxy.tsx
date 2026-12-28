import { useEffect, useRef, useState } from 'react';
import { SKILL_SYSTEMS } from '../data/portfolioData';

export function SkillGalaxy() {
  const [activeSysId, setActiveSysId] = useState<string>('llms');
  const [coords, setCoords] = useState('X:0.00 · Y:0.00 · 39 NODES');

  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const orbitLayerRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const hoverPausedRef = useRef(false);
  const activeSysIdRef = useRef(activeSysId);

  activeSysIdRef.current = activeSysId;
  const activeSys = SKILL_SYSTEMS[activeSysId] || SKILL_SYSTEMS.llms;

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const orbitLayer = orbitLayerRef.current;
    if (!stage || !canvas || !orbitLayer) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let gW = 1100;
    let gH = 580;
    let layerOffsetX = 0;
    let layerOffsetY = 96;
    let layerW = 1100;
    let layerH = 380;
    let gTime = 0;

    const stars = Array.from({ length: 90 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.4,
      a: 0.2 + Math.random() * 0.6,
    }));

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      const lRect = orbitLayer.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      gW = Math.max(320, rect.width || 1100);
      gH = Math.max(420, rect.height || 580);
      layerOffsetX = lRect.left - rect.left;
      layerOffsetY = lRect.top - rect.top;
      layerW = lRect.width || gW;
      layerH = lRect.height || 340;
      canvas.width = gW * dpr;
      canvas.height = gH * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let ro: ResizeObserver | undefined;
    if ('ResizeObserver' in window) {
      ro = new ResizeObserver(resize);
      ro.observe(stage);
      ro.observe(orbitLayer);
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const mx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const my = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      mouseRef.current = { x: mx, y: my };
      setCoords(`X:${mx.toFixed(2)} · Y:${my.toFixed(2)} · 39 NODES`);
    };
    const onPointerLeave = () => {
      mouseRef.current = { x: 0, y: 0 };
      setCoords('X:0.00 · Y:0.00 · 39 NODES');
    };

    window.addEventListener('resize', resize);
    stage.addEventListener('pointermove', onPointerMove);
    stage.addEventListener('pointerleave', onPointerLeave);

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, gW, gH);
      const sys = SKILL_SYSTEMS[activeSysIdRef.current] || SKILL_SYSTEMS.llms;
      const gMouseX = mouseRef.current.x;
      const gMouseY = mouseRef.current.y;

      const horizonY = gH * 0.28 + gMouseY * 18;
      ctx.strokeStyle = 'rgba(163, 163, 178, 0.09)';
      ctx.lineWidth = 1;
      for (let gx = -10; gx <= 10; gx++) {
        const topX = gW / 2 + gx * 36 + gMouseX * 22;
        const botX = gW / 2 + gx * 145 - gMouseX * 30;
        ctx.beginPath();
        ctx.moveTo(topX, horizonY);
        ctx.lineTo(botX, gH);
        ctx.stroke();
      }
      for (let gy = 1; gy <= 9; gy++) {
        const t = Math.pow(gy / 9, 1.7);
        const rowY = horizonY + t * (gH - horizonY);
        ctx.beginPath();
        ctx.moveTo(0, rowY);
        ctx.lineTo(gW, rowY);
        ctx.stroke();
      }

      stars.forEach((st) => {
        ctx.globalAlpha = st.a;
        ctx.fillStyle = '#FAFAFA';
        ctx.beginPath();
        ctx.arc(st.x * gW - gMouseX * 10, st.y * gH - gMouseY * 8, st.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      const lCx = layerW / 2 + gMouseX * 16;
      const lCy = layerH / 2 + gMouseY * 12;
      const cx = layerOffsetX + lCx;
      const cy = layerOffsetY + lCy;

      const pGlow = ctx.createRadialGradient(cx, cy, 10, cx, cy, 240);
      pGlow.addColorStop(0, `${sys.color}33`);
      pGlow.addColorStop(0.55, 'rgba(184, 77, 255, 0.08)');
      pGlow.addColorStop(1, 'rgba(7, 7, 10, 0)');
      ctx.fillStyle = pGlow;
      ctx.fillRect(0, 0, gW, gH);

      const isMobile = gW < 640;
      const rx1 = isMobile ? Math.min(gW * 0.3, 105) : Math.min(gW * 0.24, 210);
      const ry1 = isMobile ? 54 : 74;
      const rx2 = isMobile ? Math.min(gW * 0.43, 155) : Math.min(gW * 0.39, 360);
      const ry2 = isMobile ? 96 : 126;
      const tilt = -0.09 + gMouseY * 0.06;

      [
        { rx: rx1, ry: ry1, dash: [4, 6], alpha: 0.45 },
        { rx: rx2, ry: ry2, dash: [6, 8], alpha: 0.32 },
      ].forEach((ring) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(tilt);
        ctx.setLineDash(ring.dash);
        ctx.strokeStyle = sys.color;
        ctx.globalAlpha = ring.alpha;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.ellipse(0, 0, ring.rx, ring.ry, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;

      sys.skills.forEach((sk, idx) => {
        const el = nodeRefs.current[idx];
        if (!el) return;
        const speed = sk.ring === 1 ? 0.34 : -0.22;
        const ang = sk.angle + gTime * speed;
        const rx = sk.ring === 1 ? rx1 : rx2;
        const ry = sk.ring === 1 ? ry1 : ry2;
        const lx = Math.cos(ang) * rx;
        const ly = Math.sin(ang) * ry;
        const cosT = Math.cos(tilt);
        const sinT = Math.sin(tilt);
        const px = lCx + (lx * cosT - ly * sinT);
        const py = lCy + (lx * sinT + ly * cosT);
        const depth = Math.sin(ang);
        const scale = isMobile
          ? 0.74 + (depth + 1) * 0.1
          : 0.86 + (depth + 1) * 0.12;
        el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        el.style.zIndex = depth > 0 ? '30' : '15';
        el.style.opacity = (0.72 + (depth + 1) * 0.14).toFixed(2);
      });

      if (!reducedMotion) {
        if (!hoverPausedRef.current) gTime += 0.012;
        rafId = requestAnimationFrame(render);
      }
    };
    render();

    return () => {
      cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener('resize', resize);
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <div
      id="skills-galaxy-stage"
      ref={stageRef}
      className="relative w-full min-h-[540px] lg:min-h-[580px] rounded-xl border border-outline bg-surface-container-lowest/90 overflow-hidden select-none"
      style={{ perspective: '1200px' }}
    >
      <canvas
        id="skills-galaxy-canvas"
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block pointer-events-none"
        aria-hidden="true"
      />

      {/* Top HUD */}
      <div className="relative z-10 flex flex-wrap items-start justify-between gap-md p-md lg:p-lg pointer-events-none">
        <div className="flex flex-col gap-xs px-md py-sm rounded-lg bg-surface-container/80 backdrop-blur-md border border-outline">
          <div className="flex items-center gap-xs">
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: activeSys.color }}
            />
            <span className="font-label text-label-sm text-cyan uppercase tracking-wider">
              PLANETARY SYSTEM // {activeSys.num}
            </span>
          </div>
          <h3 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
            {activeSys.title}
          </h3>
          <p className="font-label text-label-sm text-on-surface-variant">{activeSys.meta}</p>
        </div>

        <div className="hidden sm:flex flex-col gap-xs px-md py-sm rounded-lg bg-surface-container/80 backdrop-blur-md border border-outline text-right">
          <span className="font-label text-label-sm text-on-surface-variant uppercase">
            ORBITAL ENGINE // 3D
          </span>
          <span className="font-label text-label-sm text-cyan tabular-nums">{coords}</span>
        </div>
      </div>

      {/* Central Orbit Layer */}
      <div
        id="skills-orbit-layer"
        ref={orbitLayerRef}
        className="relative z-10 w-full h-[310px] sm:h-[360px] lg:h-[380px] pointer-events-auto"
      >
        {/* Central Planet Core Node */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-xs pointer-events-none"
          style={{ zIndex: 25 }}
        >
          <div
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-surface-container border-2 flex items-center justify-center shadow-lg transition-colors duration-200"
            style={{
              borderColor: activeSys.color,
              boxShadow: `0 0 28px ${activeSys.color}44`,
            }}
          >
            <span
              className="material-symbols-outlined text-headline-md sm:text-headline-lg"
              style={{ color: activeSys.color }}
              aria-hidden="true"
            >
              {activeSys.coreIcon}
            </span>
          </div>
          <span className="px-sm py-xs rounded-full bg-surface-container/90 border border-outline font-label text-label-sm text-on-surface whitespace-nowrap">
            {activeSys.title}
          </span>
        </div>

        {/* Orbiting Nodes */}
        {activeSys.skills.map((sk, idx) => (
          <div
            key={`${activeSys.id}-${sk.name}`}
            ref={(el) => {
              nodeRefs.current[idx] = el;
            }}
            onPointerEnter={(e) => {
              hoverPausedRef.current = true;
              e.currentTarget.style.borderColor = activeSys.color;
              e.currentTarget.style.boxShadow = `0 0 18px ${activeSys.color}55`;
            }}
            onPointerLeave={(e) => {
              hoverPausedRef.current = false;
              e.currentTarget.style.borderColor = '';
              e.currentTarget.style.boxShadow = '';
            }}
            className="absolute left-0 top-0 flex items-center gap-xs px-sm py-xs rounded-full bg-surface-container/90 backdrop-blur-md border border-outline cursor-pointer transition-colors duration-150"
          >
            <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-surface-container-high border border-outline flex items-center justify-center shrink-0">
              <span
                className="material-symbols-outlined text-body-sm sm:text-body-md"
                style={{ color: activeSys.color }}
                aria-hidden="true"
              >
                {sk.icon}
              </span>
            </span>
            <span className="font-label text-label-sm text-on-surface whitespace-nowrap pr-xs">
              {sk.name}
            </span>
          </div>
        ))}
      </div>

      {/* Bottom Bar */}
      <div className="relative z-20 flex flex-col lg:flex-row lg:items-end justify-between gap-md p-md lg:p-lg pt-0">
        <div className="inline-flex items-center gap-xs self-start px-md py-xs rounded-full bg-surface-container/85 backdrop-blur-md border border-outline">
          <span className="material-symbols-outlined text-cyan text-body-md" aria-hidden="true">
            track_changes
          </span>
          <span className="font-label text-label-sm text-on-surface-variant">
            Move cursor to tilt space · Hover any skill node to inspect
          </span>
        </div>

        <div className="w-full lg:w-72 p-md rounded-lg bg-surface-container/90 backdrop-blur-md border border-outline flex flex-col gap-xs">
          <div className="flex items-center justify-between gap-xs pb-xs border-b border-outline-variant">
            <span className="font-label text-label-sm text-on-surface uppercase tracking-wider">
              Travel Planetary Systems
            </span>
            <span className="material-symbols-outlined text-cyan text-body-md" aria-hidden="true">
              public
            </span>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-xs">
            {Object.values(SKILL_SYSTEMS).map((sys) => {
              const isMatch = sys.id === activeSysId;
              return (
                <button
                  key={sys.id}
                  type="button"
                  onClick={() => setActiveSysId(sys.id)}
                  className={`galaxy-nav-btn cursor-pointer flex items-center justify-between gap-xs px-sm py-xs rounded-DEFAULT border text-left font-label text-label-sm transition ${
                    sys.isLearning ? 'col-span-2 lg:col-span-1' : ''
                  } ${
                    isMatch
                      ? 'border-cyan bg-cyan-container/60 text-on-cyan-container'
                      : sys.isLearning
                        ? 'border-dashed border-cyan/60 bg-surface text-cyan hover:bg-cyan-container/40'
                        : 'border-outline bg-surface text-on-surface-variant hover:border-electric-blue hover:text-on-surface'
                  }`}
                >
                  <span className="truncate">{sys.label}</span>
                  <span
                    className={
                      isMatch || sys.isLearning ? 'text-cyan' : 'text-electric-blue'
                    }
                  >
                    {sys.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

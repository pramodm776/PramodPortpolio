import React, { useEffect, useRef } from 'react';

function useReducedMotion() {
  return typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function GlobalParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reducedMotion = useReducedMotion();

    let bgW = window.innerWidth || 1280;
    let bgH = window.innerHeight || 720;
    const pointer = { x: -9999, y: -9999, active: false, hovering: false };

    const sectionPalettes: Record<string, string[]> = {
      home: ['#D4FF00', '#B84DFF', '#FF3D8B', '#A3A3B2'],
      about: ['#22D3EE', '#D4FF00', '#B84DFF', '#A3A3B2'],
      skills: ['#FF3D8B', '#B84DFF', '#D4FF00', '#A3A3B2'],
      projects: ['#B84DFF', '#D4FF00', '#22D3EE', '#A3A3B2'],
      experience: ['#FF3D8B', '#D4FF00', '#B84DFF', '#A3A3B2'],
      education: ['#D4FF00', '#22D3EE', '#FF3D8B', '#A3A3B2'],
      'learning-journey': ['#D4FF00', '#B84DFF', '#22D3EE', '#A3A3B2'],
      contact: ['#B84DFF', '#FF3D8B', '#D4FF00', '#A3A3B2'],
    };
    let activePalette = sectionPalettes.home;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      bgW = Math.max(320, window.innerWidth || 1280);
      bgH = Math.max(480, window.innerHeight || 720);
      canvas.width = bgW * dpr;
      canvas.height = bgH * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = bgW < 640 ? 38 : 72;
    const particles = Array.from({ length: count }, (_, k) => ({
      x: Math.random() * bgW,
      y: Math.random() * bgH,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      driftX: (Math.random() - 0.5) * 0.35,
      driftY: (Math.random() - 0.5) * 0.35,
      r: 1.4 + Math.random() * 2.1,
      idx: k,
      alpha: 0.35 + Math.random() * 0.45,
    }));

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      const targetEl = e.target as HTMLElement | null;
      pointer.hovering = !!(
        targetEl?.closest?.('article, a, button, input, textarea, #hero-3d-badge')
      );
      const sec = targetEl?.closest?.('section[id]') as HTMLElement | null;
      if (sec && sectionPalettes[sec.id]) {
        activePalette = sectionPalettes[sec.id];
      }
    };
    const onPointerLeave = () => {
      pointer.active = false;
      pointer.hovering = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove);
    document.addEventListener('pointerleave', onPointerLeave);

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, bgW, bgH);

      if (pointer.active && !reducedMotion) {
        const glowRadius = pointer.hovering ? 220 : 170;
        const glow = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          glowRadius,
        );
        if (pointer.hovering) {
          glow.addColorStop(0, 'rgba(255, 61, 139, 0.18)');
          glow.addColorStop(0.5, 'rgba(212, 255, 0, 0.09)');
          glow.addColorStop(1, 'rgba(7, 7, 10, 0)');
        } else {
          glow.addColorStop(0, 'rgba(212, 255, 0, 0.12)');
          glow.addColorStop(0.5, 'rgba(184, 77, 255, 0.06)');
          glow.addColorStop(1, 'rgba(7, 7, 10, 0)');
        }
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, bgW, bgH);
      }

      const repelRadius = pointer.hovering ? 185 : 150;
      const speedBoost = pointer.hovering ? 2.8 : 2.1;

      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        let nearCursor = false;
        if (!reducedMotion) {
          if (pointer.active) {
            const dx = pt.x - pointer.x;
            const dy = pt.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 0 && dist < repelRadius) {
              nearCursor = true;
              const force = (1 - dist / repelRadius) * speedBoost;
              pt.vx += (dx / dist) * force;
              pt.vy += (dy / dist) * force;
            }
          }
          pt.vx = pt.vx * 0.92 + pt.driftX * 0.08;
          pt.vy = pt.vy * 0.92 + pt.driftY * 0.08;
          pt.x += pt.vx;
          pt.y += pt.vy;

          if (pt.x < -10) pt.x = bgW + 10;
          if (pt.x > bgW + 10) pt.x = -10;
          if (pt.y < -10) pt.y = bgH + 10;
          if (pt.y > bgH + 10) pt.y = -10;
        }

        for (let j = i + 1; j < particles.length; j++) {
          const other = particles[j];
          const ldist = Math.hypot(pt.x - other.x, pt.y - other.y);
          const maxLink = pointer.hovering && nearCursor ? 140 : 115;
          if (ldist < maxLink) {
            ctx.globalAlpha =
              (1 - ldist / maxLink) * (pointer.hovering && nearCursor ? 0.34 : 0.18);
            ctx.strokeStyle =
              pointer.hovering && nearCursor ? '#D4FF00' : activePalette[1];
            ctx.lineWidth = pointer.hovering && nearCursor ? 1.15 : 0.8;
            ctx.beginPath();
            ctx.moveTo(pt.x, pt.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }

        ctx.globalAlpha =
          nearCursor && pointer.hovering ? Math.min(1, pt.alpha + 0.35) : pt.alpha;
        ctx.fillStyle =
          nearCursor && pointer.hovering
            ? pt.idx % 2 === 0
              ? '#FF3D8B'
              : '#D4FF00'
            : activePalette[pt.idx % activePalette.length];
        ctx.beginPath();
        ctx.arc(
          pt.x,
          pt.y,
          nearCursor && pointer.hovering ? pt.r * 1.45 : pt.r,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };
    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      id="global-bg-particles"
      ref={canvasRef}
      className="fixed inset-0 w-full h-full block pointer-events-none z-0"
      aria-hidden="true"
    />
  );
}

interface NeuralCoreCanvasProps {
  stageRef: React.RefObject<HTMLDivElement | null>;
  targetTiltRef: React.MutableRefObject<{ x: number; y: number }>;
}

export function NeuralCoreCanvas({ stageRef, targetTiltRef }: NeuralCoreCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reducedMotion = useReducedMotion();

    let width = 480;
    let height = 480;

    const resize = () => {
      const stage = stageRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(280, rect.width || 480);
      height = Math.max(280, rect.height || 480);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const phi = (1 + Math.sqrt(5)) / 2;
    const baseVerts = [
      [-1, phi, 0],
      [1, phi, 0],
      [-1, -phi, 0],
      [1, -phi, 0],
      [0, -1, phi],
      [0, 1, phi],
      [0, -1, -phi],
      [0, 1, -phi],
      [phi, 0, -1],
      [phi, 0, 1],
      [-phi, 0, -1],
      [-phi, 0, 1],
    ].map((v) => {
      const len = Math.hypot(v[0], v[1], v[2]);
      return [v[0] / len, v[1] / len, v[2] / len];
    });

    const edges: [number, number][] = [];
    for (let i = 0; i < baseVerts.length; i++) {
      for (let j = i + 1; j < baseVerts.length; j++) {
        const d = Math.hypot(
          baseVerts[i][0] - baseVerts[j][0],
          baseVerts[i][1] - baseVerts[j][1],
          baseVerts[i][2] - baseVerts[j][2],
        );
        if (d < 1.2) edges.push([i, j]);
      }
    }

    const particles = Array.from({ length: 72 }, (_, p) => {
      const theta = Math.random() * Math.PI * 2;
      const costheta = Math.random() * 2 - 1;
      const r = 1.25 + Math.random() * 0.65;
      const sintheta = Math.sqrt(1 - costheta * costheta);
      return {
        x: r * sintheta * Math.cos(theta),
        y: r * sintheta * Math.sin(theta),
        z: r * costheta,
        size: 1 + Math.random() * 1.8,
        color: p % 3 === 0 ? '#D4FF00' : p % 3 === 1 ? '#B84DFF' : '#FF3D8B',
      };
    });

    const rotatePoint = (pt: number[], rx: number, ry: number) => {
      const [x, y, z] = pt;
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x1 = x * cosY - z * sinY;
      const z1 = z * cosY + x * sinY;
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y2 = y * cosX - z1 * sinX;
      const z2 = z1 * cosX + y * sinX;
      return [x1, y2, z2];
    };

    const project = (pt: number[], scale: number) => {
      const fov = 3.2;
      const z = pt[2] + fov;
      const factor = (scale * fov) / z;
      return [width / 2 + pt[0] * factor, height / 2 + pt[1] * factor, pt[2]];
    };

    let rotX = 0.35;
    let rotY = 0.2;
    let rafId = 0;

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const scale = Math.min(width, height) * 0.26;
      const rx = rotX + targetTiltRef.current.x;
      const ry = rotY + targetTiltRef.current.y;

      const grad = ctx.createRadialGradient(
        width / 2,
        height / 2,
        scale * 0.1,
        width / 2,
        height / 2,
        scale * 1.6,
      );
      grad.addColorStop(0, 'rgba(184, 77, 255, 0.24)');
      grad.addColorStop(0.5, 'rgba(255, 61, 139, 0.09)');
      grad.addColorStop(1, 'rgba(7, 7, 10, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      [
        { r: scale * 1.25, tilt: 0.45, color: 'rgba(212, 255, 0, 0.32)' },
        { r: scale * 1.48, tilt: -0.65, color: 'rgba(184, 77, 255, 0.32)' },
      ].forEach((ring) => {
        ctx.save();
        ctx.translate(width / 2, height / 2);
        ctx.rotate(ring.tilt + ry * 0.35);
        ctx.scale(1, 0.36);
        ctx.beginPath();
        ctx.arc(0, 0, ring.r, 0, Math.PI * 2);
        ctx.strokeStyle = ring.color;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.restore();
      });

      particles.forEach((pt) => {
        const rp = rotatePoint([pt.x, pt.y, pt.z], rx * 0.7, ry * 0.7);
        const proj = project(rp, scale);
        const alpha = Math.max(0.15, Math.min(0.85, (rp[2] + 1.5) / 3));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(proj[0], proj[1], pt.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      const projected = baseVerts.map((v) => project(rotatePoint(v, rx, ry), scale));
      edges.forEach(([ia, ib]) => {
        const a = projected[ia];
        const b = projected[ib];
        const depth = (a[2] + b[2]) / 2;
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.strokeStyle =
          depth > 0 ? 'rgba(212, 255, 0, 0.65)' : 'rgba(184, 77, 255, 0.32)';
        ctx.lineWidth = depth > 0 ? 1.5 : 1;
        ctx.stroke();
      });

      ctx.beginPath();
      ctx.arc(width / 2, height / 2, scale * 0.24, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(184, 77, 255, 0.45)';
      ctx.fill();
      ctx.strokeStyle = '#D4FF00';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      projected.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p[0], p[1], p[2] > 0 ? 4 : 2.5, 0, Math.PI * 2);
        ctx.fillStyle = p[2] > 0 ? '#D4FF00' : '#FF3D8B';
        ctx.fill();
      });

      if (!reducedMotion) {
        rotY += 0.0055;
        rotX += 0.002;
        rafId = requestAnimationFrame(renderFrame);
      }
    };
    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [stageRef, targetTiltRef]);

  return (
    <canvas
      id="neural-3d-canvas"
      ref={canvasRef}
      className="absolute inset-0 w-full h-full block pointer-events-none opacity-65"
      aria-hidden="true"
    />
  );
}

interface SectionRefProps {
  containerRef: React.RefObject<HTMLElement | null>;
}

export function AboutBgCanvas({ containerRef }: SectionRefProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = containerRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reducedMotion = useReducedMotion();

    let abW = 1200;
    let abH = 620;
    let abTime = 0;
    const abMouse = { x: 0, y: 0 };

    const resize = () => {
      const r = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      abW = r.width || 1200;
      abH = r.height || 620;
      canvas.width = abW * dpr;
      canvas.height = abH * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const onPointerMove = (e: PointerEvent) => {
      const r = section.getBoundingClientRect();
      abMouse.x = (e.clientX - r.left) / r.width - 0.5;
      abMouse.y = (e.clientY - r.top) / r.height - 0.5;
    };

    window.addEventListener('resize', resize);
    section.addEventListener('pointermove', onPointerMove);

    const cubeVerts = [
      [-1, -1, -1],
      [1, -1, -1],
      [1, 1, -1],
      [-1, 1, -1],
      [-1, -1, 1],
      [1, -1, 1],
      [1, 1, 1],
      [-1, 1, 1],
    ];
    const cubeEdges = [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
      [4, 5],
      [5, 6],
      [6, 7],
      [7, 4],
      [0, 4],
      [1, 5],
      [2, 6],
      [3, 7],
    ];
    const octVerts = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1],
    ];
    const octEdges = [
      [0, 2],
      [0, 3],
      [0, 4],
      [0, 5],
      [1, 2],
      [1, 3],
      [1, 4],
      [1, 5],
      [2, 4],
      [4, 3],
      [3, 5],
      [5, 2],
    ];
    const bgShapes = [
      { rx: 0.12, ry: 0.22, size: 42, type: 'cube', color: 'rgba(212, 255, 0, 0.26)', speed: 0.7 },
      { rx: 0.88, ry: 0.2, size: 48, type: 'oct', color: 'rgba(255, 61, 139, 0.28)', speed: -0.6 },
      { rx: 0.52, ry: 0.14, size: 30, type: 'oct', color: 'rgba(184, 77, 255, 0.28)', speed: 0.9 },
      { rx: 0.08, ry: 0.8, size: 36, type: 'oct', color: 'rgba(184, 77, 255, 0.24)', speed: -0.8 },
      { rx: 0.92, ry: 0.78, size: 40, type: 'cube', color: 'rgba(212, 255, 0, 0.22)', speed: 0.55 },
    ];

    let rafId = 0;
    const draw = () => {
      ctx.clearRect(0, 0, abW, abH);

      const horizonY = abH * 0.38 + abMouse.y * 18;
      const cx = abW * 0.5 + abMouse.x * 28;
      ctx.strokeStyle = 'rgba(184, 77, 255, 0.12)';
      ctx.lineWidth = 1;
      for (let gx = -9; gx <= 9; gx++) {
        ctx.beginPath();
        ctx.moveTo(cx + gx * 48, horizonY);
        ctx.lineTo(cx + gx * 210, abH);
        ctx.stroke();
      }
      for (let gy = 1; gy <= 8; gy++) {
        const p = (gy + ((abTime * 0.6) % 1)) / 8;
        const rowY = horizonY + Math.pow(p, 1.8) * (abH - horizonY);
        ctx.beginPath();
        ctx.moveTo(0, rowY);
        ctx.lineTo(abW, rowY);
        ctx.stroke();
      }

      bgShapes.forEach((sh, idx) => {
        const sx = sh.rx * abW + abMouse.x * (22 + idx * 5);
        const sy =
          sh.ry * abH + Math.sin(abTime * 1.1 + idx) * 12 + abMouse.y * (18 + idx * 4);
        const verts = sh.type === 'cube' ? cubeVerts : octVerts;
        const edges = sh.type === 'cube' ? cubeEdges : octEdges;
        const ax = abTime * sh.speed + idx;
        const ay = abTime * sh.speed * 0.8 + idx;
        const cosX = Math.cos(ax);
        const sinX = Math.sin(ax);
        const cosY = Math.cos(ay);
        const sinY = Math.sin(ay);

        const proj = verts.map(([x, y, z]) => {
          const y1 = y * cosX - z * sinX;
          const z1 = y * sinX + z * cosX;
          const x2 = x * cosY + z1 * sinY;
          const z2 = -x * sinY + z1 * cosY;
          const scale = 2.4 / (3.2 - z2);
          return [sx + x2 * sh.size * scale, sy + y1 * sh.size * scale];
        });

        ctx.strokeStyle = sh.color;
        ctx.lineWidth = 1.25;
        edges.forEach(([ia, ib]) => {
          ctx.beginPath();
          ctx.moveTo(proj[ia][0], proj[ia][1]);
          ctx.lineTo(proj[ib][0], proj[ib][1]);
          ctx.stroke();
        });
      });

      if (!reducedMotion) {
        abTime += 0.012;
        rafId = requestAnimationFrame(draw);
      }
    };
    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      section.removeEventListener('pointermove', onPointerMove);
    };
  }, [containerRef]);

  return (
    <canvas
      id="about-bg-3d"
      ref={canvasRef}
      className="absolute inset-0 w-full h-full block pointer-events-none z-0"
      aria-hidden="true"
    />
  );
}

export function AboutTesseractCanvas() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hudTopRef = useRef<HTMLDivElement>(null);
  const hudBotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reducedMotion = useReducedMotion();

    let aW = 460;
    let aH = 380;
    const resize = () => {
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      aW = Math.max(280, rect.width || 460);
      aH = Math.max(260, rect.height || 380);
      canvas.width = aW * dpr;
      canvas.height = aH * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const cubeVerts = [
      [-1, -1, -1],
      [1, -1, -1],
      [1, 1, -1],
      [-1, 1, -1],
      [-1, -1, 1],
      [1, -1, 1],
      [1, 1, 1],
      [-1, 1, 1],
    ];
    const cubeEdges = [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
      [4, 5],
      [5, 6],
      [6, 7],
      [7, 4],
      [0, 4],
      [1, 5],
      [2, 6],
      [3, 7],
    ];
    const innerVerts = [
      [0.58, 0, 0],
      [-0.58, 0, 0],
      [0, 0.58, 0],
      [0, -0.58, 0],
      [0, 0, 0.58],
      [0, 0, -0.58],
    ];
    const innerEdges = [
      [0, 2],
      [0, 3],
      [0, 4],
      [0, 5],
      [1, 2],
      [1, 3],
      [1, 4],
      [1, 5],
      [2, 4],
      [4, 3],
      [3, 5],
      [5, 2],
    ];
    const innerFaces = [
      [0, 2, 4],
      [0, 4, 3],
      [0, 3, 5],
      [0, 5, 2],
      [1, 2, 4],
      [1, 4, 3],
      [1, 3, 5],
      [1, 5, 2],
    ];

    const shellPts = Array.from({ length: 54 }, (_, sp) => {
      const phi = Math.acos(1 - (2 * (sp + 0.5)) / 54);
      const th = Math.PI * (1 + Math.sqrt(5)) * sp;
      const rad = 1.35 + (sp % 3) * 0.14;
      return {
        x: rad * Math.sin(phi) * Math.cos(th),
        y: rad * Math.sin(phi) * Math.sin(th),
        z: rad * Math.cos(phi),
        c: sp % 3 === 0 ? '#D4FF00' : sp % 3 === 1 ? '#FF3D8B' : '#B84DFF',
        s: 1.4 + (sp % 3) * 0.6,
      };
    });

    let aRotX = 0.42;
    let aRotY = 0.55;
    let aTiltX = 0;
    let aTiltY = 0;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let dragVelX = 0;
    let dragVelY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onPointerUp = () => {
      isDragging = false;
    };
    const onPointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      if (isDragging) {
        dragVelY = (e.clientX - lastX) * 0.012;
        dragVelX = (e.clientY - lastY) * 0.012;
        aRotY += dragVelY;
        aRotX += dragVelX;
        lastX = e.clientX;
        lastY = e.clientY;
      } else {
        aTiltY = nx * 0.45;
        aTiltX = ny * 0.35;
      }
      if (!reducedMotion) {
        if (hudTopRef.current) {
          hudTopRef.current.style.transform = `translate3d(${(nx * -8).toFixed(1)}px,${(ny * -6).toFixed(1)}px, 36px)`;
        }
        if (hudBotRef.current) {
          hudBotRef.current.style.transform = `translate3d(${(nx * 10).toFixed(1)}px,${(ny * 8).toFixed(1)}px, 42px)`;
        }
      }
    };
    const onPointerLeave = () => {
      aTiltX = 0;
      aTiltY = 0;
      if (hudTopRef.current) hudTopRef.current.style.transform = 'translateZ(36px)';
      if (hudBotRef.current) hudBotRef.current.style.transform = 'translateZ(42px)';
    };

    window.addEventListener('resize', resize);
    stage.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    stage.addEventListener('pointermove', onPointerMove);
    stage.addEventListener('pointerleave', onPointerLeave);

    const rot3D = (pt: number[], rx: number, ry: number, rz: number) => {
      const [x, y, z] = pt;
      const cy = Math.cos(ry);
      const sy = Math.sin(ry);
      const x1 = x * cy - z * sy;
      const z1 = z * cy + x * sy;
      const cx = Math.cos(rx);
      const sx = Math.sin(rx);
      const y2 = y * cx - z1 * sx;
      const z2 = z1 * cx + y * sx;
      if (rz) {
        const cz = Math.cos(rz);
        const sz = Math.sin(rz);
        return [x1 * cz - y2 * sz, y2 * cz + x1 * sz, z2];
      }
      return [x1, y2, z2];
    };

    const proj3D = (pt: number[], sc: number) => {
      const fov = 3.8;
      const f = (sc * fov) / (pt[2] + fov);
      return [aW / 2 + pt[0] * f, aH / 2 + pt[1] * f, pt[2]];
    };

    let tick = 0;
    let rafId = 0;

    const draw = () => {
      ctx.clearRect(0, 0, aW, aH);
      const sc = Math.min(aW, aH) * 0.25;
      const rx = aRotX + aTiltX;
      const ry = aRotY + aTiltY;

      const aura = ctx.createRadialGradient(
        aW / 2,
        aH / 2,
        sc * 0.1,
        aW / 2,
        aH / 2,
        sc * 1.8,
      );
      aura.addColorStop(0, 'rgba(184, 77, 255, 0.28)');
      aura.addColorStop(0.45, 'rgba(255, 61, 139, 0.12)');
      aura.addColorStop(0.75, 'rgba(212, 255, 0, 0.05)');
      aura.addColorStop(1, 'rgba(7, 7, 10, 0)');
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, aW, aH);

      const rings = [
        { r: 1.42, rx: rx + 0.5, ry: ry + tick * 0.4, color: 'rgba(212, 255, 0, 0.48)' },
        { r: 1.62, rx: rx - 0.8, ry: -ry * 0.8 + tick * 0.25, color: 'rgba(255, 61, 139, 0.42)' },
        { r: 1.25, rx: rx + 1.2, ry: ry * 1.2 - tick * 0.35, color: 'rgba(184, 77, 255, 0.45)' },
      ];
      rings.forEach((rg, rIdx) => {
        ctx.beginPath();
        for (let s = 0; s <= 48; s++) {
          const ang = (s / 48) * Math.PI * 2;
          const p3 = rot3D([Math.cos(ang) * rg.r, Math.sin(ang) * rg.r, 0], rg.rx, rg.ry, rIdx * 0.6);
          const pp = proj3D(p3, sc);
          if (s === 0) ctx.moveTo(pp[0], pp[1]);
          else ctx.lineTo(pp[0], pp[1]);
        }
        ctx.strokeStyle = rg.color;
        ctx.lineWidth = 1.25;
        ctx.stroke();

        const satAng = tick * (1.2 + rIdx * 0.45) + rIdx * 2.1;
        const satP = proj3D(
          rot3D([Math.cos(satAng) * rg.r, Math.sin(satAng) * rg.r, 0], rg.rx, rg.ry, rIdx * 0.6),
          sc,
        );
        ctx.beginPath();
        ctx.arc(satP[0], satP[1], 3.2, 0, Math.PI * 2);
        ctx.fillStyle = rIdx === 0 ? '#D4FF00' : rIdx === 1 ? '#FF3D8B' : '#B84DFF';
        ctx.fill();
      });

      shellPts.forEach((sp) => {
        const rp = rot3D([sp.x, sp.y, sp.z], rx * 0.55, ry * 0.55 + tick * 0.15, 0);
        const pp = proj3D(rp, sc);
        ctx.globalAlpha = Math.max(0.2, Math.min(0.9, (rp[2] + 1.8) / 3.2));
        ctx.fillStyle = sp.c;
        ctx.beginPath();
        ctx.arc(pp[0], pp[1], sp.s, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      const pInner = innerVerts.map((v) =>
        proj3D(rot3D(v, -rx * 1.15, -ry * 1.35, tick * 0.25), sc),
      );
      const sortedFaces = innerFaces
        .map((f) => ({ f, z: (pInner[f[0]][2] + pInner[f[1]][2] + pInner[f[2]][2]) / 3 }))
        .sort((a, b) => a.z - b.z);

      sortedFaces.forEach((item, idx) => {
        const f = item.f;
        ctx.beginPath();
        ctx.moveTo(pInner[f[0]][0], pInner[f[0]][1]);
        ctx.lineTo(pInner[f[1]][0], pInner[f[1]][1]);
        ctx.lineTo(pInner[f[2]][0], pInner[f[2]][1]);
        ctx.closePath();
        ctx.fillStyle =
          idx % 2 === 0 ? 'rgba(184, 77, 255, 0.22)' : 'rgba(255, 61, 139, 0.18)';
        ctx.fill();
      });

      innerEdges.forEach(([ia, ib]) => {
        const a = pInner[ia];
        const b = pInner[ib];
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.strokeStyle =
          (a[2] + b[2]) / 2 > 0 ? '#D4FF00' : 'rgba(212, 255, 0, 0.45)';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      });

      const pCube = cubeVerts.map((v) => proj3D(rot3D(v, rx, ry, 0), sc));
      cubeEdges.forEach(([ia, ib]) => {
        const a = pCube[ia];
        const b = pCube[ib];
        const depth = (a[2] + b[2]) / 2;
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.strokeStyle =
          depth > 0 ? 'rgba(184, 77, 255, 0.85)' : 'rgba(255, 61, 139, 0.35)';
        ctx.lineWidth = depth > 0 ? 1.8 : 1.1;
        ctx.stroke();
      });

      pCube.forEach((p, idx) => {
        ctx.beginPath();
        ctx.arc(p[0], p[1], p[2] > 0 ? 4 : 2.5, 0, Math.PI * 2);
        ctx.fillStyle = idx % 2 === 0 ? '#D4FF00' : '#FF3D8B';
        ctx.fill();
      });

      if (!reducedMotion) {
        if (!isDragging) {
          aRotY += 0.0065 + dragVelY;
          aRotX += 0.0028 + dragVelX;
          dragVelX *= 0.92;
          dragVelY *= 0.92;
        }
        tick += 0.014;
        rafId = requestAnimationFrame(draw);
      }
    };
    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      stage.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <div
      id="about-3d-stage"
      ref={stageRef}
      className="relative w-full h-[300px] lg:h-[380px] flex items-center justify-center select-none cursor-grab active:cursor-grabbing"
      style={{ perspective: '1100px' }}
    >
      <canvas
        id="about-3d-canvas"
        ref={canvasRef}
        className="w-full h-full block"
        aria-label="Interactive 3D Neural Core Sculpture"
      />
      <div
        id="about-3d-hud-top"
        ref={hudTopRef}
        className="pointer-events-none absolute top-sm left-sm lg:top-md lg:left-md px-sm lg:px-md py-xs rounded-full bg-surface-container/80 backdrop-blur-md border border-cyan/40 flex items-center gap-xs transition-transform duration-150 ease-out"
        style={{ transform: 'translateZ(36px)' }}
      >
        <span className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
        <span className="font-label text-label-sm text-cyan uppercase tracking-wider">
          Neural Core // 3D
        </span>
      </div>
      <div
        id="about-3d-hud-bottom"
        ref={hudBotRef}
        className="pointer-events-none absolute bottom-sm right-sm lg:bottom-md lg:right-md px-sm lg:px-md py-xs rounded-full bg-surface-container/80 backdrop-blur-md border border-electric-blue/40 flex items-center gap-xs transition-transform duration-150 ease-out"
        style={{ transform: 'translateZ(42px)' }}
      >
        <span
          className="material-symbols-outlined text-electric-blue text-body-md"
          aria-hidden="true"
        >
          3d_rotation
        </span>
        <span className="font-label text-label-sm text-on-surface uppercase tracking-wider">
          RAG · Agents · ML
        </span>
      </div>
    </div>
  );
}

interface NeuralNetworkBgCanvasProps {
  id: string;
  containerRef: React.RefObject<HTMLElement | null>;
  nodeCount?: number;
  pulseCount?: number;
  maxDist?: number;
}

export function NeuralNetworkBgCanvas({
  id,
  containerRef,
  nodeCount = 42,
  pulseCount = 14,
  maxDist = 210,
}: NeuralNetworkBgCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = containerRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reducedMotion = useReducedMotion();

    let w = 1280;
    let h = 900;
    const mouse = { x: 0, y: 0 };

    const resize = () => {
      const r = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(320, r.width || 1280);
      h = Math.max(360, r.height || 900);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const onPointerMove = (e: PointerEvent) => {
      const r = section.getBoundingClientRect();
      mouse.x = (e.clientX - r.left) / w - 0.5;
      mouse.y = (e.clientY - r.top) / h - 0.5;
    };

    window.addEventListener('resize', resize);
    section.addEventListener('pointermove', onPointerMove);

    const palette = ['#B84DFF', '#FF3D8B', '#D4FF00'];
    const nodes = Array.from({ length: nodeCount }, (_, ni) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      z: 0.35 + Math.random() * 0.9,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      r: 2 + Math.random() * 2.4,
      color: palette[ni % palette.length],
      phase: Math.random() * Math.PI * 2,
    }));

    const pulses = Array.from({ length: pulseCount }, (_, pi) => ({
      a: Math.floor(Math.random() * nodeCount),
      b: Math.floor(Math.random() * nodeCount),
      t: Math.random(),
      speed: 0.012 + Math.random() * 0.016,
      color: palette[pi % palette.length],
    }));

    let tick = 0;
    let rafId = 0;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      tick += 0.025;

      nodes.forEach((n) => {
        if (!reducedMotion) {
          n.x += n.vx * n.z;
          n.y += n.vy * n.z;
          if (n.x < -20) n.x = w + 20;
          if (n.x > w + 20) n.x = -20;
          if (n.y < -20) n.y = h + 20;
          if (n.y > h + 20) n.y = -20;
        }
      });

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        const ax = a.x + mouse.x * 26 * a.z;
        const ay = a.y + mouse.y * 22 * a.z;
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const bx = b.x + mouse.x * 26 * b.z;
          const by = b.y + mouse.y * 22 * b.z;
          const dist = Math.hypot(bx - ax, by - ay);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.28;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.strokeStyle =
              i % 3 === 0
                ? `rgba(212, 255, 0, ${alpha.toFixed(3)})`
                : i % 3 === 1
                  ? `rgba(255, 61, 139, ${alpha.toFixed(3)})`
                  : `rgba(184, 77, 255, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      if (!reducedMotion) {
        pulses.forEach((p) => {
          p.t += p.speed;
          let na = nodes[p.a];
          let nb = nodes[p.b];
          const dist = Math.hypot(nb.x - na.x, nb.y - na.y);
          if (p.t >= 1 || dist > maxDist * 1.4 || p.a === p.b) {
            p.a = Math.floor(Math.random() * nodeCount);
            let best = (p.a + 1) % nodeCount;
            let bestD = 9999;
            for (let k = 0; k < nodeCount; k++) {
              if (k === p.a) continue;
              const dd = Math.hypot(nodes[k].x - nodes[p.a].x, nodes[k].y - nodes[p.a].y);
              if (dd < bestD && dd > 25) {
                bestD = dd;
                best = k;
              }
            }
            p.b = best;
            p.t = 0;
            na = nodes[p.a];
            nb = nodes[p.b];
          }
          const ax = na.x + mouse.x * 26 * na.z;
          const ay = na.y + mouse.y * 22 * na.z;
          const bx = nb.x + mouse.x * 26 * nb.z;
          const by = nb.y + mouse.y * 22 * nb.z;
          const px = ax + (bx - ax) * p.t;
          const py = ay + (by - ay) * p.t;

          const glow = ctx.createRadialGradient(px, py, 0, px, py, 10);
          glow.addColorStop(0, p.color);
          glow.addColorStop(1, 'rgba(7, 7, 10, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(px, py, 10, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      nodes.forEach((n) => {
        const nx = n.x + mouse.x * 26 * n.z;
        const ny = n.y + mouse.y * 22 * n.z;
        const pulseR = n.r * (0.85 + Math.sin(tick + n.phase) * 0.25);
        ctx.beginPath();
        ctx.arc(nx, ny, pulseR * 2.4, 0, Math.PI * 2);
        ctx.fillStyle =
          n.color === '#D4FF00'
            ? 'rgba(212, 255, 0, 0.12)'
            : n.color === '#FF3D8B'
              ? 'rgba(255, 61, 139, 0.12)'
              : 'rgba(184, 77, 255, 0.14)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(nx, ny, pulseR, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.globalAlpha = 0.72;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };
    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      section.removeEventListener('pointermove', onPointerMove);
    };
  }, [containerRef, nodeCount, pulseCount, maxDist]);

  return (
    <canvas
      id={id}
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 w-full h-full block z-0"
      aria-hidden="true"
    />
  );
}

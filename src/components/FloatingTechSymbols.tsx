import React from 'react';

interface FloatingTile {
  label: string;
  depth: number;
  position: React.CSSProperties;
  glow: 'cyan' | 'magenta' | 'purple';
  anim: 'a' | 'b';
  delay?: string;
  size: string;
  transform: string;
  mobileVisible?: boolean;
  svg: React.ReactNode;
}

const FLOATING_TILES: FloatingTile[] = [
  {
    label: 'Python',
    depth: 18,
    position: { left: '4%', top: '14%' },
    glow: 'cyan',
    anim: 'a',
    size: 'w-12 h-12 sm:w-14 sm:h-14',
    transform: 'perspective(700px) rotateX(12deg) rotateY(14deg)',
    mobileVisible: true,
    svg: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 sm:w-7 sm:h-7" fill="none">
        <path
          d="M12 2c-2.7 0-2.5 1.2-2.5 1.2v1.3h2.6v.4H8.5C7 4.9 6 6 6 7.8v2.6c0 1.6 1.1 2.6 2.7 2.6h1.6v-1.3c0-1.5 1.2-2.7 2.8-2.7h2.7c1.4 0 2.5-1.1 2.5-2.5V4.5C18.3 3 17.2 2 14.5 2H12zm-1.4 1.4c.4 0 .7.3.7.7s-.3.7-.7.7-.7-.3-.7-.7.3-.7.7-.7z"
          fill="#3776AB"
        />
        <path
          d="M12 22c2.7 0 2.5-1.2 2.5-1.2v-1.3h-2.6v-.4h3.6c1.5 0 2.5-1.1 2.5-2.9v-2.6c0-1.6-1.1-2.6-2.7-2.6h-1.6v1.3c0 1.5-1.2 2.7-2.8 2.7H8.2c-1.4 0-2.5 1.1-2.5 2.5v2c0 1.5 1.1 2.5 3.8 2.5H12zm1.4-1.4c-.4 0-.7-.3-.7-.7s.3-.7.7-.7.7.3.7.7-.3.7-.7.7z"
          fill="#FFD43B"
        />
      </svg>
    ),
  },
  {
    label: 'PyTorch',
    depth: 24,
    position: { left: '34%', top: '11%' },
    glow: 'magenta',
    anim: 'b',
    delay: '-1.2s',
    size: 'w-11 h-11 sm:w-12 sm:h-12',
    transform: 'perspective(700px) rotateX(10deg) rotateY(-12deg)',
    mobileVisible: true,
    svg: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 sm:w-6 sm:h-6" fill="none">
        <path
          d="M16.2 6.8l-1.4 1.4a5.5 5.5 0 1 1-7.8 0L12 3.2V6a6.5 6.5 0 1 0 4.2.8z"
          fill="#EE4C2C"
        />
        <circle cx="15.3" cy="5.2" r="1.3" fill="#EE4C2C" />
      </svg>
    ),
  },
  {
    label: 'LangChain',
    depth: 15,
    position: { left: '52%', top: '13%' },
    glow: 'cyan',
    anim: 'a',
    delay: '-2.4s',
    size: 'w-12 h-12 p-2.5',
    transform: 'perspective(700px) rotateX(-8deg) rotateY(14deg)',
    mobileVisible: true,
    svg: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
        <path
          d="M8.5 14.5l-2 2a3.5 3.5 0 0 1-5-5l3-3a3.5 3.5 0 0 1 5 0M15.5 9.5l2-2a3.5 3.5 0 0 1 5 5l-3 3a3.5 3.5 0 0 1-5 0"
          stroke="#D4FF00"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path d="M9 15l6-6" stroke="#FAFAFA" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: 'TensorFlow',
    depth: 22,
    position: { right: '16%', top: '11%' },
    glow: 'purple',
    anim: 'b',
    delay: '-0.7s',
    size: 'w-12 h-12 p-2.5',
    transform: 'perspective(700px) rotateX(12deg) rotateY(-14deg)',
    svg: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
        <path
          d="M12 2L3 7v4l4.5-2.5V20L12 22V9.5L16.5 12v-4L12 2z"
          fill="#FF6F00"
        />
        <path d="M12 2l9 5v4l-4.5-2.5V15l-4.5 2.5V2z" fill="#FFA000" opacity="0.85" />
      </svg>
    ),
  },
  {
    label: 'React',
    depth: 26,
    position: { right: '4%', top: '18%' },
    glow: 'cyan',
    anim: 'a',
    delay: '-3.1s',
    size: 'w-12 h-12 sm:w-14 sm:h-14',
    transform: 'perspective(700px) rotateX(8deg) rotateY(-16deg)',
    mobileVisible: true,
    svg: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 sm:w-7 sm:h-7" fill="none">
        <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#61DAFB" strokeWidth="1.5" />
        <ellipse
          cx="12"
          cy="12"
          rx="9"
          ry="3.6"
          transform="rotate(60 12 12)"
          stroke="#61DAFB"
          strokeWidth="1.5"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9"
          ry="3.6"
          transform="rotate(120 12 12)"
          stroke="#61DAFB"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    label: 'Ollama',
    depth: 14,
    position: { left: '2.5%', top: '44%' },
    glow: 'purple',
    anim: 'b',
    delay: '-1.8s',
    size: 'w-12 h-12',
    transform: 'perspective(700px) rotateX(-10deg) rotateY(16deg)',
    svg: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
        <rect x="6" y="7" width="12" height="11" rx="5" stroke="#FAFAFA" strokeWidth="1.8" />
        <path
          d="M8.5 7V4.5c0-.8 1.5-.8 1.5 0V7M14 7V4.5c0-.8 1.5-.8 1.5 0V7"
          stroke="#FAFAFA"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="10" cy="12" r="1.2" fill="#D4FF00" />
        <circle cx="14" cy="12" r="1.2" fill="#D4FF00" />
      </svg>
    ),
  },
  {
    label: 'LangGraph',
    depth: 20,
    position: { left: '55%', top: '34%' },
    glow: 'magenta',
    anim: 'a',
    delay: '-4.1s',
    size: 'w-12 h-12',
    transform: 'perspective(700px) rotateX(10deg) rotateY(10deg)',
    svg: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
        <circle cx="6" cy="7" r="2.2" fill="#FF3D8B" />
        <circle cx="18" cy="7" r="2.2" fill="#D4FF00" />
        <circle cx="12" cy="17" r="2.2" fill="#B84DFF" />
        <path d="M8 7h8M7.2 8.8l3.6 6.4M16.8 8.8l-3.6 6.4" stroke="#FAFAFA" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    label: 'Scikit-learn',
    depth: 16,
    position: { right: '3%', top: '44%' },
    glow: 'purple',
    anim: 'b',
    delay: '-2.9s',
    size: 'w-12 h-12 p-2.5',
    transform: 'perspective(700px) rotateX(-8deg) rotateY(-14deg)',
    svg: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
        <circle cx="9.5" cy="13.5" r="5" fill="#F89939" opacity="0.9" />
        <circle cx="15.5" cy="9.5" r="4" fill="#3499CD" opacity="0.9" />
        <text
          x="6.5"
          y="15.5"
          fontSize="6"
          fontWeight="700"
          fill="#07070A"
          fontFamily="Space Mono, monospace"
        >
          sk
        </text>
      </svg>
    ),
  },
  {
    label: 'JavaScript',
    depth: 22,
    position: { left: '4%', bottom: '11%' },
    glow: 'cyan',
    anim: 'a',
    delay: '-0.9s',
    size: 'w-11 h-11 sm:w-12 sm:h-12 p-2',
    transform: 'perspective(700px) rotateX(-12deg) rotateY(14deg)',
    mobileVisible: true,
    svg: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 sm:w-7 sm:h-7" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
        <text
          x="10"
          y="19"
          fontSize="10"
          fontWeight="700"
          fill="#07070A"
          fontFamily="Space Grotesk, sans-serif"
        >
          JS
        </text>
      </svg>
    ),
  },
  {
    label: 'TypeScript',
    depth: 19,
    position: { left: '20%', bottom: '7%' },
    glow: 'purple',
    anim: 'b',
    delay: '-3.6s',
    size: 'w-12 h-12',
    transform: 'perspective(700px) rotateX(-10deg) rotateY(-10deg)',
    svg: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="3" fill="#3178C6" />
        <text
          x="9.5"
          y="19"
          fontSize="10"
          fontWeight="700"
          fill="#FAFAFA"
          fontFamily="Space Grotesk, sans-serif"
        >
          TS
        </text>
      </svg>
    ),
  },
  {
    label: 'Node.js',
    depth: 16,
    position: { left: '41%', bottom: '9%' },
    glow: 'cyan',
    anim: 'a',
    delay: '-2.1s',
    size: 'w-12 h-12',
    transform: 'perspective(700px) rotateX(12deg) rotateY(8deg)',
    svg: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
        <path
          d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5z"
          stroke="#68A063"
          strokeWidth="2"
          fill="rgba(104,160,99,0.18)"
        />
        <text
          x="7.5"
          y="14.5"
          fontSize="7"
          fontWeight="700"
          fill="#68A063"
          fontFamily="Space Mono, monospace"
        >
          JS
        </text>
      </svg>
    ),
  },
  {
    label: 'Docker',
    depth: 25,
    position: { left: '55%', bottom: '22%' },
    glow: 'purple',
    anim: 'b',
    delay: '-1.5s',
    size: 'w-11 h-11 sm:w-12 sm:h-12 p-2.5',
    transform: 'perspective(700px) rotateX(8deg) rotateY(-12deg)',
    mobileVisible: true,
    svg: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 sm:w-7 sm:h-7" fill="none">
        <rect x="6" y="10" width="2.5" height="2.5" fill="#2496ED" />
        <rect x="9.5" y="10" width="2.5" height="2.5" fill="#2496ED" />
        <rect x="13" y="10" width="2.5" height="2.5" fill="#2496ED" />
        <rect x="9.5" y="6.8" width="2.5" height="2.5" fill="#2496ED" />
        <path
          d="M3 13.5h15.5c1.5 0 2.5-1 2.8-2-.8-.3-1.8-.2-2.3.4-.3-1-.9-1.7-1.6-2-.4 1-.2 2.2.3 3H3v.6c0 3 2.5 5 6.5 5 5 0 8.8-2.4 10-5.6"
          stroke="#2496ED"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    label: 'PostgreSQL',
    depth: 17,
    position: { right: '32%', bottom: '8%' },
    glow: 'magenta',
    anim: 'a',
    delay: '-4.4s',
    size: 'w-12 h-12',
    transform: 'perspective(700px) rotateX(-12deg) rotateY(10deg)',
    svg: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
        <ellipse cx="12" cy="6.5" rx="6.5" ry="2.8" stroke="#60A5FA" strokeWidth="1.8" />
        <path
          d="M5.5 6.5v11c0 1.6 2.9 2.8 6.5 2.8s6.5-1.2 6.5-2.8v-11"
          stroke="#60A5FA"
          strokeWidth="1.8"
        />
        <path d="M5.5 12c0 1.6 2.9 2.8 6.5 2.8s6.5-1.2 6.5-2.8" stroke="#60A5FA" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    label: 'Tailwind CSS',
    depth: 23,
    position: { right: '5%', bottom: '25%' },
    glow: 'cyan',
    anim: 'b',
    delay: '-0.5s',
    size: 'w-11 h-11 sm:w-12 sm:h-12 p-2.5',
    transform: 'perspective(700px) rotateX(10deg) rotateY(-15deg)',
    mobileVisible: true,
    svg: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 sm:w-7 sm:h-7" fill="none">
        <path
          d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C15.6 7.1 14.5 6 12 6zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C10.6 13.1 9.5 12 7 12z"
          fill="#38BDF8"
        />
      </svg>
    ),
  },
  {
    label: 'AWS',
    depth: 20,
    position: { right: '15%', bottom: '9%' },
    glow: 'magenta',
    anim: 'a',
    delay: '-2.7s',
    size: 'w-12 h-12',
    transform: 'perspective(700px) rotateX(-8deg) rotateY(-12deg)',
    svg: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
        <text
          x="3.5"
          y="13.5"
          fontSize="7.5"
          fontWeight="700"
          fill="#FAFAFA"
          fontFamily="Space Grotesk, sans-serif"
        >
          aws
        </text>
        <path
          d="M4 16.5c4.5 2.5 11.5 2.5 16 0"
          stroke="#FF9900"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M18 15.2l2.3 1.2-1 2.2"
          stroke="#FF9900"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    depth: 15,
    position: { right: '3%', bottom: '8%' },
    glow: 'purple',
    anim: 'b',
    delay: '-3.9s',
    size: 'w-11 h-11 sm:w-12 sm:h-12',
    transform: 'perspective(700px) rotateX(12deg) rotateY(-10deg)',
    mobileVisible: true,
    svg: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 sm:w-6 sm:h-6" fill="#FAFAFA">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.48 2 2 6.58 2 12.22c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.14-4.55-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.35 9.35 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.22C22 6.58 17.52 2 12 2z"
        />
      </svg>
    ),
  },
];

interface FloatingTechSymbolsProps {
  mouseOffset: { x: number; y: number };
}

export function FloatingTechSymbols({ mouseOffset }: FloatingTechSymbolsProps) {
  return (
    <div
      id="hero-floating-symbols"
      className="absolute inset-0 z-[5] overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {FLOATING_TILES.map((tile) => (
        <div
          key={tile.label}
          className={`zenz-float-wrap ${tile.mobileVisible ? 'block' : 'hidden md:block'}`}
          style={{
            ...tile.position,
            transform: `translate3d(${(-mouseOffset.x * tile.depth).toFixed(1)}px, ${(-mouseOffset.y * tile.depth).toFixed(1)}px, 0)`,
          }}
        >
          <div
            className={`zenz-float-tile zenz-glow-${tile.glow} ${
              tile.anim === 'a' ? 'zenz-anim-a' : 'zenz-anim-b'
            } ${tile.size}`}
            style={{
              transform: tile.transform,
              animationDelay: tile.delay,
            }}
          >
            {tile.svg}
            <span className="zenz-tile-label">{tile.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

import type { Particle } from '../../data/lineup';

/** Small SVG ingredients that float around the cup, like the flying garnish in the reel. */
export function ParticleShape({ kind, accent }: { kind: Particle; accent: string }) {
  switch (kind) {
    case 'ice':
      return (
        <svg viewBox="0 0 60 60" aria-hidden="true">
          <defs>
            <linearGradient id="ice-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
              <stop offset="1" stopColor="#cfe9f7" stopOpacity="0.45" />
            </linearGradient>
          </defs>
          <rect x="6" y="6" width="48" height="48" rx="11" fill="url(#ice-g)" stroke="#fff" strokeOpacity="0.9" strokeWidth="2" />
          <path d="M16 18 L28 14" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
          <rect x="22" y="26" width="22" height="18" rx="5" fill="#fff" fillOpacity="0.25" />
        </svg>
      );
    case 'leaf':
      return (
        <svg viewBox="0 0 60 60" aria-hidden="true">
          <path d="M8 50 C8 22 26 8 54 6 C52 34 36 52 8 50 Z" fill="#7DBA4A" />
          <path d="M8 50 C8 22 26 8 54 6 C52 34 36 52 8 50 Z" fill="url(#leaf-g)" />
          <defs>
            <linearGradient id="leaf-g" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#3F7D25" />
              <stop offset="1" stopColor="#A6DB6A" stopOpacity="0.4" />
            </linearGradient>
          </defs>
          <path d="M12 47 C24 34 36 22 50 10" stroke="#E7F7C8" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'bean':
      return (
        <svg viewBox="0 0 60 60" aria-hidden="true">
          <ellipse cx="30" cy="30" rx="18" ry="25" fill="#5B3219" transform="rotate(28 30 30)" />
          <ellipse cx="30" cy="30" rx="18" ry="25" fill="url(#bean-g)" transform="rotate(28 30 30)" />
          <defs>
            <radialGradient id="bean-g" cx="0.35" cy="0.3" r="0.8">
              <stop offset="0" stopColor="#B07A4E" stopOpacity="0.9" />
              <stop offset="1" stopColor="#2E1508" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path d="M22 12 C34 22 26 38 38 48" stroke="#2A1206" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'drop':
      return (
        <svg viewBox="0 0 60 60" aria-hidden="true">
          <path d="M30 4 C40 20 48 30 48 40 A18 18 0 0 1 12 40 C12 30 20 20 30 4 Z" fill={accent} />
          <ellipse cx="23" cy="38" rx="4" ry="7" fill="#fff" fillOpacity="0.55" />
        </svg>
      );
    case 'slice':
      return (
        <svg viewBox="0 0 60 60" aria-hidden="true">
          <circle cx="30" cy="30" r="25" fill={accent} />
          <circle cx="30" cy="30" r="20" fill="#fff" fillOpacity="0.35" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <path key={a} d="M30 30 L30 12" stroke="#fff" strokeOpacity="0.8" strokeWidth="2.5" strokeLinecap="round" transform={`rotate(${a} 30 30)`} />
          ))}
        </svg>
      );
    case 'berry':
      return (
        <svg viewBox="0 0 60 60" aria-hidden="true">
          <path d="M30 54 C14 44 8 30 12 20 C16 12 26 14 30 18 C34 14 44 12 48 20 C52 30 46 44 30 54 Z" fill="#E2354F" />
          {[
            [22, 26],
            [36, 24],
            [29, 34],
            [20, 37],
            [39, 36],
            [30, 45],
          ].map(([x, y]) => (
            <ellipse key={`${x}${y}`} cx={x} cy={y} rx="1.6" ry="2.4" fill="#FFE58A" />
          ))}
          <path d="M20 14 L30 20 L40 14 L34 12 L30 6 L26 12 Z" fill="#4E9A2E" />
        </svg>
      );
    case 'spark':
      return (
        <svg viewBox="0 0 60 60" aria-hidden="true">
          <path d="M30 4 C32 22 38 28 56 30 C38 32 32 38 30 56 C28 38 22 32 4 30 C22 28 28 22 30 4 Z" fill={accent} />
        </svg>
      );
  }
}

/** Where each of the six particles sits around the cup, and how big it is. */
export const particleSlots = [
  { x: -36, y: -32, s: 70, r: -18, d: 0 },
  { x: 36, y: -38, s: 58, r: 24, d: 0.05 },
  { x: 44, y: 4, s: 52, r: -10, d: 0.1 },
  { x: -44, y: 10, s: 56, r: 32, d: 0.08 },
  { x: -32, y: 40, s: 42, r: 12, d: 0.14 },
  { x: 34, y: 38, s: 64, r: -28, d: 0.12 },
];

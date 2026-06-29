import { useMemo } from 'react';

const COLORS = ['#ff2d95', '#b537f2', '#00f0ff', '#aaff00', '#ffe600', '#ff7b00'];

export function Balloons({ count = 14 }: { count?: number }) {
  const balloons = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 40 + Math.random() * 40,
        duration: 8 + Math.random() * 8,
        delay: Math.random() * 8,
        color: COLORS[i % COLORS.length],
      })),
    [count],
  );

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {balloons.map((b) => (
        <div
          key={b.id}
          className="balloon-rise absolute"
          style={{
            left: `${b.left}%`,
            width: `${b.size}px`,
            height: `${b.size * 1.2}px`,
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
          }}
        >
          <svg viewBox="0 0 100 120" width="100%" height="100%">
            <defs>
              <radialGradient id={`bal${b.id}`} cx="35%" cy="30%">
                <stop offset="0%" stopColor="#fff" stopOpacity="0.6" />
                <stop offset="40%" stopColor={b.color} />
                <stop offset="100%" stopColor={b.color} stopOpacity="0.7" />
              </radialGradient>
            </defs>
            <ellipse cx="50" cy="45" rx="38" ry="45" fill={`url(#bal${b.id})`} />
            <path d="M50 90 L46 100 L54 100 Z" fill={b.color} />
            <path d="M50 100 Q45 110 50 120 Q55 110 50 100" stroke={b.color} strokeWidth="1.5" fill="none" />
          </svg>
        </div>
      ))}
    </div>
  );
}

export function Confetti({ count = 80 }: { count?: number }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 6 + Math.random() * 10,
        duration: 3 + Math.random() * 4,
        delay: Math.random() * 5,
        color: COLORS[i % COLORS.length],
        shape: i % 3,
      })),
    [count],
  );

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {pieces.map((p) => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size * (p.shape === 1 ? 0.4 : 1)}px`,
            background: p.color,
            borderRadius: p.shape === 0 ? '50%' : p.shape === 1 ? '2px' : '0',
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            boxShadow: `0 0 6px ${p.color}`,
          }}
        />
      ))}
    </div>
  );
}

export function FloatingHearts({ count = 18 }: { count?: number }) {
  const hearts = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 16 + Math.random() * 24,
        duration: 6 + Math.random() * 6,
        delay: Math.random() * 6,
        color: COLORS[i % 3],
      })),
    [count],
  );

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {hearts.map((h) => (
        <div
          key={h.id}
          className="heart-float"
          style={{
            left: `${h.left}%`,
            fontSize: `${h.size}px`,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
            color: h.color,
            filter: `drop-shadow(0 0 6px ${h.color})`,
          }}
        >
          <svg width={h.size} height={h.size} viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 21s-7-4.5-9.5-9C1 9 2.5 5 6 5c2 0 3.5 1 4 2.5C10.5 6 12 5 14 5c3.5 0 5 4 3.5 7-2.5 4.5-9.5 9-9.5 9z" />
          </svg>
        </div>
      ))}
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';

const COLORS = ['#ff2d95', '#b537f2', '#00f0ff', '#aaff00', '#ffe600', '#ff7b00'];

interface Burst {
  id: number;
  x: number;
  y: number;
  particles: { angle: number; color: string; distance: number }[];
}

export function Fireworks() {
  const [bursts, setBursts] = useState<Burst[]>([]);
  const idRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const x = 10 + Math.random() * 80;
      const y = 15 + Math.random() * 50;
      const particles = Array.from({ length: 28 }).map((_, i) => ({
        angle: (i / 28) * Math.PI * 2,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        distance: 60 + Math.random() * 80,
      }));
      const id = idRef.current++;
      setBursts((b) => [...b, { id, x, y, particles }]);
      setTimeout(() => setBursts((b) => b.filter((x) => x.id !== id)), 1300);
    }, 1400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-10">
      {bursts.map((burst) => (
        <div key={burst.id} className="absolute" style={{ left: `${burst.x}%`, top: `${burst.y}%` }}>
          {burst.particles.map((p, i) => (
            <div
              key={i}
              className="firework-particle"
              style={{
                background: p.color,
                boxShadow: `0 0 8px ${p.color}, 0 0 16px ${p.color}`,
                transform: `translate(${Math.cos(p.angle) * p.distance}px, ${Math.sin(p.angle) * p.distance}px)`,
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

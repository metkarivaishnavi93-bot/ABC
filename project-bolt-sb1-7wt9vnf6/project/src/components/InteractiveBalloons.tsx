import { useState } from 'react';

const COLORS = ['#ff2d95', '#b537f2', '#00f0ff', '#aaff00', '#ffe600', '#ff7b00'];
const MESSAGES = [
  'Pop! 🎈',
  'Yay!',
  'Wheee!',
  'Celebrate!',
  'You rock!',
  'Bestie!',
  'Shine on!',
  'Go Sejal!',
];

export function InteractiveBalloons() {
  const [popped, setPopped] = useState<number[]>([]);
  const [msg, setMsg] = useState<string | null>(null);

  const pop = (i: number) => {
    if (popped.includes(i)) return;
    setPopped((p) => [...p, i]);
    setMsg(MESSAGES[Math.floor(Math.random() * MESSAGES.length)]);
    setTimeout(() => setMsg(null), 1200);
  };

  const allPopped = popped.length === 8;

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex flex-wrap justify-center gap-4 max-w-2xl">
        {Array.from({ length: 8 }).map((_, i) => {
          const color = COLORS[i % COLORS.length];
          const isPopped = popped.includes(i);
          return (
            <button
              key={i}
              onClick={() => pop(i)}
              className="relative transition-all duration-300 hover:scale-110"
              style={{ width: 70, height: 90, opacity: isPopped ? 0.2 : 1, transform: isPopped ? 'scale(0.6)' : '' }}
              aria-label={`Balloon ${i + 1}`}
            >
              <svg viewBox="0 0 100 120" width="100%" height="100%">
                <defs>
                  <radialGradient id={`ib${i}`} cx="35%" cy="30%">
                    <stop offset="0%" stopColor="#fff" stopOpacity="0.7" />
                    <stop offset="40%" stopColor={color} />
                    <stop offset="100%" stopColor={color} stopOpacity="0.7" />
                  </radialGradient>
                </defs>
                {isPopped ? (
                  <text x="50" y="60" textAnchor="middle" fontSize="28" fill={color}>💥</text>
                ) : (
                  <>
                    <ellipse cx="50" cy="45" rx="38" ry="45" fill={`url(#ib${i})`} />
                    <path d="M50 90 L46 100 L54 100 Z" fill={color} />
                    <path d="M50 100 Q45 110 50 120 Q55 110 50 100" stroke={color} strokeWidth="1.5" fill="none" />
                  </>
                )}
              </svg>
            </button>
          );
        })}
      </div>

      <div className="h-8">
        {msg && (
          <span
            className="font-display text-3xl reveal"
            style={{
              background: 'linear-gradient(90deg, #ff2d95, #ffe600, #00f0ff)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 0 10px rgba(255,230,0,0.6))',
            }}
          >
            {msg}
          </span>
        )}
      </div>

      {allPopped && (
        <p className="font-hand text-2xl text-neon-lime reveal" style={{ textShadow: '0 0 12px #aaff00' }}>
          You popped them all! Now make a wish — it is bound to come true. 🌟
        </p>
      )}
      {!allPopped && (
        <p className="text-white/50 text-sm">Tap each balloon to pop it!</p>
      )}
    </div>
  );
}

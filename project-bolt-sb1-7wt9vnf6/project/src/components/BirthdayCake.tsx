import { useState } from 'react';

export function BirthdayCake() {
  const [candlesLit, setCandlesLit] = useState(true);
  const [wishMade, setWishMade] = useState(false);

  const blowCandles = () => {
    if (!candlesLit) return;
    setCandlesLit(false);
    setTimeout(() => setWishMade(true), 600);
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative" style={{ width: 240, height: 280 }}>
        {/* Candles */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 flex gap-4">
          {[0, 1, 2].map((i) => (
            <div key={i} className="relative flex flex-col items-center">
              {candlesLit && (
                <div
                  className="flame"
                  style={{
                    width: 14,
                    height: 22,
                    background: 'radial-gradient(circle at 50% 70%, #ffe600, #ff7b00, #ff2d95)',
                    borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
                    boxShadow: '0 0 16px #ffe600, 0 0 32px #ff7b00',
                    marginBottom: -2,
                  }}
                />
              )}
              <div
                style={{
                  width: 6,
                  height: 36,
                  background: 'linear-gradient(#ff2d95, #b537f2)',
                  borderRadius: 3,
                  boxShadow: '0 0 8px rgba(255,45,149,0.5)',
                }}
              />
            </div>
          ))}
        </div>

        {/* Top tier */}
        <div
          className="absolute left-1/2 -translate-x-1/2"
          style={{
            top: 60,
            width: 160,
            height: 70,
            background: 'linear-gradient(135deg, #ff2d95, #b537f2)',
            borderRadius: '12px 12px 8px 8px',
            boxShadow: '0 0 30px rgba(181,55,242,0.5)',
          }}
        >
          <div className="absolute top-0 left-0 right-0 h-3 rounded-t-xl" style={{ background: '#fff', opacity: 0.3 }} />
          {/* Drips */}
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="absolute bottom-0"
              style={{
                left: `${10 + i * 20}%`,
                width: 14,
                height: 18,
                background: '#fff',
                borderRadius: '0 0 50% 50%',
                opacity: 0.85,
              }}
            />
          ))}
        </div>

        {/* Bottom tier */}
        <div
          className="absolute left-1/2 -translate-x-1/2"
          style={{
            top: 130,
            width: 220,
            height: 90,
            background: 'linear-gradient(135deg, #00f0ff, #b537f2)',
            borderRadius: '12px 12px 12px 12px',
            boxShadow: '0 0 40px rgba(0,240,255,0.4)',
          }}
        >
          <div className="absolute top-0 left-0 right-0 h-3 rounded-t-xl" style={{ background: '#fff', opacity: 0.3 }} />
          {/* Sprinkles */}
          {Array.from({ length: 16 }).map((_, i) => (
            <div
              key={i}
              className="absolute"
              style={{
                left: `${5 + Math.random() * 85}%`,
                top: `${20 + Math.random() * 60}%`,
                width: 8,
                height: 3,
                background: ['#ffe600', '#aaff00', '#ff2d95', '#fff'][i % 4],
                borderRadius: 2,
                transform: `rotate(${Math.random() * 360}deg)`,
              }}
            />
          ))}
        </div>

        {/* Plate */}
        <div
          className="absolute left-1/2 -translate-x-1/2"
          style={{
            top: 215,
            width: 260,
            height: 16,
            background: 'linear-gradient(90deg, rgba(255,255,255,0.2), rgba(255,255,255,0.5), rgba(255,255,255,0.2))',
            borderRadius: '50%',
            boxShadow: '0 8px 20px rgba(0,0,0,0.4)',
          }}
        />
      </div>

      <button
        onClick={blowCandles}
        disabled={!candlesLit}
        className="px-8 py-3 rounded-full font-semibold text-white transition-all"
        style={{
          background: candlesLit
            ? 'linear-gradient(90deg, #ff2d95, #b537f2)'
            : 'rgba(255,255,255,0.1)',
          boxShadow: candlesLit ? '0 0 24px rgba(255,45,149,0.6)' : 'none',
        }}
      >
        {candlesLit ? 'Make a Wish & Blow 🕯️' : wishMade ? 'Wish Made! 🌟' : 'Blown Out!'}
      </button>
      {wishMade && (
        <p className="font-hand text-2xl text-neon-cyan reveal" style={{ textShadow: '0 0 12px #00f0ff' }}>
          Your wish is on its way to the stars...
        </p>
      )}
    </div>
  );
}

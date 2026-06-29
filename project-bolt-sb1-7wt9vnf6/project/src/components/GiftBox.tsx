import { useState } from 'react';

export function GiftBox() {
  const [opened, setOpened] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const open = () => {
    if (opened) return;
    setOpened(true);
    setTimeout(() => setRevealed(true), 800);
  };

  return (
    <div className="flex flex-col items-center gap-8">
      <div
        className={`relative cursor-pointer ${opened ? 'gift-open' : 'gift-shake'}`}
        onClick={open}
        style={{ width: 140, height: 140 }}
      >
        {/* Box body */}
        <div
          className="absolute bottom-0"
          style={{
            width: 120,
            height: 100,
            left: 10,
            background: 'linear-gradient(135deg, #ff2d95, #b537f2)',
            borderRadius: 8,
            boxShadow: '0 0 30px rgba(255,45,149,0.5)',
          }}
        >
          <div className="absolute left-1/2 top-0 -translate-x-1/2 w-4 h-full" style={{ background: '#ffe600' }} />
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-4" style={{ background: '#ffe600' }} />
        </div>
        {/* Lid */}
        <div
          className="absolute"
          style={{
            width: 140,
            height: 30,
            top: 10,
            background: 'linear-gradient(135deg, #b537f2, #00f0ff)',
            borderRadius: 8,
            boxShadow: '0 0 24px rgba(0,240,255,0.5)',
          }}
        >
          <div className="absolute left-1/2 -translate-x-1/2 w-5 h-full" style={{ background: '#ffe600' }} />
        </div>
        {/* Bow */}
        <div
          className="absolute"
          style={{
            top: -10,
            left: '50%',
            transform: 'translateX(-50%)',
            fontSize: 36,
            filter: 'drop-shadow(0 0 8px #ffe600)',
          }}
        >
          🎀
        </div>
      </div>

      {!opened && (
        <p className="font-hand text-2xl text-white/70 animate-pulse">Tap the gift to open it!</p>
      )}

      {revealed && (
        <div className="glass-card p-8 max-w-md text-center reveal">
          <div className="text-5xl mb-3">💝</div>
          <p className="font-display text-2xl neon-text mb-2">A Promise</p>
          <p className="font-body text-white/90 leading-relaxed">
            Inside this little box is a promise — that no matter where life takes us, I'll always be
            just a call away. You're not just a best friend; you're family. This year is going to be
            your most magical one yet.
          </p>
        </div>
      )}
    </div>
  );
}

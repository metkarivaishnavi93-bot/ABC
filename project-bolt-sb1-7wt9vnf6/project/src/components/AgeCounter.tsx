import { useEffect, useState } from 'react';

const BIRTH = new Date('2006-09-07T00:00:00');

function calc() {
  const now = new Date();
  const diff = now.getTime() - BIRTH.getTime();
  const years = diff / (1000 * 60 * 60 * 24 * 365.25);
  const wholeYears = Math.floor(years);
  const days = Math.floor((years - wholeYears) * 365.25);
  const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
  const totalHours = Math.floor(diff / (1000 * 60 * 60));
  const totalMinutes = Math.floor(diff / (1000 * 60));
  const totalSeconds = Math.floor(diff / 1000);
  return { wholeYears, days, totalDays, totalHours, totalMinutes, totalSeconds };
}

export function AgeCounter() {
  const [age, setAge] = useState(calc());

  useEffect(() => {
    const t = setInterval(() => setAge(calc()), 1000);
    return () => clearInterval(t);
  }, []);

  const stats = [
    { label: 'Years', value: age.wholeYears, color: '#ff2d95' },
    { label: 'Days Lived', value: age.totalDays, color: '#b537f2' },
    { label: 'Hours', value: age.totalHours, color: '#00f0ff' },
    { label: 'Minutes', value: age.totalMinutes, color: '#aaff00' },
    { label: 'Seconds', value: age.totalSeconds, color: '#ffe600' },
  ];

  return (
    <div className="text-center">
      <p className="font-hand text-3xl text-neon-cyan mb-2" style={{ textShadow: '0 0 12px #00f0ff' }}>
        You have been a gift to this world for
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 max-w-4xl mx-auto mt-6">
        {stats.map((s) => (
          <div key={s.label} className="glass-card p-5">
            <p
              className="font-body font-extrabold text-2xl sm:text-3xl tabular-nums"
              style={{ color: s.color, textShadow: `0 0 12px ${s.color}` }}
            >
              {s.value.toLocaleString()}
            </p>
            <p className="text-white/60 text-sm mt-1">{s.label}</p>
          </div>
        ))}
      </div>
      <p className="font-hand text-2xl text-white/80 mt-6">
        ...and every single second has been better because you are in it.
      </p>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { Shuffle } from 'lucide-react';

const COMPLIMENTS = [
  'You are the human equivalent of a perfect playlist — every moment with you hits just right.',
  'If confidence were a perfume, you would be the entire store.',
  'Your smile could power a small city. We have checked.',
  'You are 1% chaos, 99% sunshine, and 100% my favorite person. (Yes, that is more than 100. You are just that much.)',
  'Sejal, you are proof that the universe sometimes shows off when it makes people.',
  'You are the only person who can make a bad day good just by existing nearby.',
  'Your laugh is illegally good. I am still not over it.',
  'You are smarter than my phone, and my phone is pretty smart.',
  'If kindness were a sport, you would be banned for winning too much.',
  'You are the plot twist every story needs.',
];

export function Compliments() {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  const next = () => {
    setFade(false);
    setTimeout(() => {
      setIndex((i) => (i + 1) % COMPLIMENTS.length);
      setFade(true);
    }, 300);
  };

  useEffect(() => {
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="max-w-2xl mx-auto text-center">
      <div className="glass-card p-8 min-h-[160px] flex items-center justify-center">
        <p
          className={`font-hand text-2xl sm:text-3xl leading-snug transition-opacity duration-300 ${fade ? 'opacity-100' : 'opacity-0'}`}
          style={{
            background: 'linear-gradient(90deg, #ff2d95, #b537f2, #00f0ff)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          {COMPLIMENTS[index]}
        </p>
      </div>
      <button
        onClick={next}
        className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full glass hover:scale-105 transition-transform"
      >
        <Shuffle size={18} className="text-neon-cyan" />
        <span className="text-white/80 text-sm">Another one</span>
      </button>
    </div>
  );
}
